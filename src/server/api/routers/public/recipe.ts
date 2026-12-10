import {
  and,
  asc,
  count,
  desc,
  eq,
  gte,
  ilike,
  inArray,
  isNotNull,
  type SQL,
  sql,
} from "drizzle-orm";
import { alias, unionAll } from "drizzle-orm/pg-core";
import { z } from "zod";

import { verifyPreviewToken } from "@/lib/preview";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import type { db as database } from "@/server/db";
import {
  categories,
  cuisines,
  events,
  recipe_bookmarks,
  recipe_categories,
  recipe_cuisines,
  recipe_ratings,
  recipes,
} from "@/server/db/schema";

const recipeViewsCount = (since?: Date) =>
  sql<number>`(
    SELECT CAST(COUNT(*) as int) FROM ${events}
    WHERE ${events.type} = 'view'
      AND ${events.entityType} = 'recipe'
      AND ${events.entityId} = ${recipes.id}
      ${since ? sql`AND ${events.createdAt} >= ${since.toISOString()}::timestamptz` : sql``}
  )`;

const MAX_LIST_LIMIT = 48;
const MAX_SECTION_IDS = 24;
const MAX_SEARCH_LENGTH = 100;

// Cursor pagination needs a unique sort key, so recipes sharing a createdAt
// or title (e.g. seeded in one insert) are tie-broken by id. createdAt is
// passed around as Postgres text to keep its microsecond precision.
const recipeCursorSchema = z.object({
  value: z.string(),
  id: z.number(),
});

type RecipeSortBy = "title" | "createdAt";

const getRecipeCursorCondition = (
  sortBy: RecipeSortBy,
  cursor?: z.infer<typeof recipeCursorSchema>,
) => {
  if (!cursor) {
    return undefined;
  }

  return sortBy === "createdAt"
    ? sql`(${recipes.createdAt}, ${recipes.id}) < (${cursor.value}::timestamptz, ${cursor.id})`
    : sql`(${recipes.title}, ${recipes.id}) > (${cursor.value}, ${cursor.id})`;
};

const getRecipeCursorOrder = (sortBy: RecipeSortBy) =>
  sortBy === "createdAt"
    ? [desc(recipes.createdAt), desc(recipes.id)]
    : [asc(recipes.title), asc(recipes.id)];

const getNextRecipeCursor = (
  sortBy: RecipeSortBy,
  results: { id: number; title: string; createdAtCursor: string }[],
  limit: number,
) => {
  const lastResult = results[results.length - 1];

  if (!lastResult || results.length < limit) {
    return null;
  }

  return {
    value:
      sortBy === "createdAt" ? lastResult.createdAtCursor : lastResult.title,
    id: lastResult.id,
  };
};

const getRecipeDetails = async (db: typeof database, where: SQL | undefined) =>
  (
    await db
      .select({
        id: recipes.id,
        title: recipes.title,
        description: recipes.description,
        image: recipes.image,
        difficulty: recipes.difficulty,
        content: recipes.content,
        servings: recipes.servings,
        slug: recipes.slug,
        time: recipes.time,
        createdAt: recipes.createdAt,
        updatedAt: recipes.updatedAt,
        publishedAt: recipes.publishedAt,
        avgRating: sql<number>`CAST(ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) as float)`,
        ratingsCount: sql<number>`CAST(COUNT(DISTINCT ${recipe_ratings.id}) as int)`,
        categories: sql<{ name: string; slug: string }[]>`
				COALESCE(
					jsonb_agg(DISTINCT jsonb_build_object('name', ${categories.name}, 'slug', ${categories.slug}))
    FILTER (WHERE ${categories.name} IS NOT NULL AND ${categories.slug} IS NOT NULL AND ${categories.publishedAt} IS NOT NULL),
					'[]'::jsonb
				)
				`.as("categories"),
        cuisines: sql<{ name: string; slug: string }[]>`
				COALESCE(
					jsonb_agg(DISTINCT jsonb_build_object('name', ${cuisines.name}, 'slug', ${cuisines.slug}))
    FILTER (WHERE ${cuisines.name} IS NOT NULL AND ${cuisines.slug} IS NOT NULL AND ${cuisines.publishedAt} IS NOT NULL),
					'[]'::jsonb
				)
				`.as("cuisines"),
      })
      .from(recipes)
      .leftJoin(recipe_ratings, eq(recipe_ratings.recipeId, recipes.id))
      .leftJoin(recipe_categories, eq(recipe_categories.recipeId, recipes.id))
      .leftJoin(categories, eq(categories.id, recipe_categories.categoryId))
      .leftJoin(recipe_cuisines, eq(recipe_cuisines.recipeId, recipes.id))
      .leftJoin(cuisines, eq(cuisines.id, recipe_cuisines.cuisineId))
      .where(where)
      .groupBy(recipes.id)
      .limit(1)
  )?.[0] ?? null;

export const publicRecipeRouter = createTRPCRouter({
  // Recipes opened by the same visitors (same day, or same account) who
  // opened this one
  getAlsoViewed: publicProcedure
    .input(z.number().int().positive())
    .query(async ({ ctx, input: recipeId }) => {
      const thisView = alias(events, "this_view");
      const otherView = alias(events, "other_view");
      const since = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);

      // One join per identity instead of `visitorHash = … OR userId = …`, so
      // each side can use its own index
      const coViews = (sameViewer: SQL) =>
        ctx.db
          .select({
            entityId: sql<number>`${otherView.entityId}`.as("entity_id"),
            viewer:
              sql<string>`COALESCE(${otherView.userId}, ${otherView.visitorHash})`.as(
                "viewer",
              ),
          })
          .from(thisView)
          .innerJoin(
            otherView,
            and(
              eq(otherView.type, "view"),
              eq(otherView.entityType, "recipe"),
              sql`${otherView.entityId} <> ${thisView.entityId}`,
              sameViewer,
            ),
          )
          .where(
            and(
              eq(thisView.type, "view"),
              eq(thisView.entityType, "recipe"),
              eq(thisView.entityId, recipeId),
              gte(thisView.createdAt, since),
            ),
          );

      const matches = unionAll(
        coViews(eq(otherView.visitorHash, thisView.visitorHash)),
        coViews(eq(otherView.userId, thisView.userId)),
      ).as("matches");
      const viewers = sql<number>`COUNT(DISTINCT ${matches.viewer})`;

      const ranked = await ctx.db
        .select({ id: matches.entityId, viewers })
        .from(matches)
        .groupBy(matches.entityId)
        .orderBy(desc(viewers))
        .limit(4);

      if (!ranked.length) return [];

      const results = await ctx.db
        .select({
          id: recipes.id,
          title: recipes.title,
          description: recipes.description,
          image: recipes.image,
          difficulty: recipes.difficulty,
          servings: recipes.servings,
          slug: recipes.slug,
          time: recipes.time,
          publishedAt: recipes.publishedAt,
          avgRating: sql<number>`CAST(ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) as float)`,
          ratingsCount: sql<number>`CAST(COUNT(DISTINCT ${recipe_ratings.id}) as int)`,
        })
        .from(recipes)
        .leftJoin(recipe_ratings, eq(recipe_ratings.recipeId, recipes.id))
        .where(
          and(
            inArray(
              recipes.id,
              ranked.map((row) => row.id),
            ),
            isNotNull(recipes.publishedAt),
          ),
        )
        .groupBy(recipes.id);

      const order = new Map(ranked.map((row, idx) => [row.id, idx]));

      return results.sort(
        (a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0),
      );
    }),

  getRecipeBySlug: publicProcedure
    .input(z.string())
    .query(({ ctx, input }) =>
      getRecipeDetails(
        ctx.db,
        and(eq(recipes.slug, input), isNotNull(recipes.publishedAt)),
      ),
    ),

  getRecipePreview: publicProcedure
    .input(z.string())
    .query(({ ctx, input: token }) => {
      const preview = verifyPreviewToken(token);

      if (preview?.type !== "recipe") return null;

      return getRecipeDetails(ctx.db, eq(recipes.id, preview.id));
    }),

  getRecipesSlugs: publicProcedure.query(({ ctx }) => {
    return ctx.db.query.recipes.findMany({
      columns: {
        slug: true,
        updatedAt: true,
        publishedAt: true,
      },
      where: isNotNull(recipes.publishedAt),
      orderBy: (recipes, { desc }) => [desc(recipes.createdAt)],
    });
  }),

  getRandomRecipes: publicProcedure
    .input(z.number().int().min(1).max(MAX_LIST_LIMIT))
    .query(({ ctx, input: recipesCount }) => {
      return ctx.db
        .select({
          id: recipes.id,
          title: recipes.title,
          description: recipes.description,
          image: recipes.image,
          difficulty: recipes.difficulty,
          servings: recipes.servings,
          slug: recipes.slug,
          time: recipes.time,
          publishedAt: recipes.publishedAt,
          avgRating: sql<number>`CAST(ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) as float)`,
          ratingsCount: sql<number>`CAST(COUNT(DISTINCT ${recipe_ratings.id}) as int)`,
        })
        .from(recipes)
        .leftJoin(recipe_ratings, eq(recipe_ratings.recipeId, recipes.id))
        .where(isNotNull(recipes.publishedAt))
        .groupBy(recipes.id)
        .orderBy(sql`RANDOM()`)
        .limit(recipesCount);
    }),

  getRecipesForSection: publicProcedure
    .input(
      z.object({
        mode: z.enum([
          "random",
          "most_recent",
          "most_liked",
          "most_viewed",
          "most_bookmarked",
          "trending",
          "specific",
        ]),
        recipeIds: z
          .array(z.number().int().positive())
          .max(MAX_SECTION_IDS)
          .default([]),
        limit: z.number().int().min(1).max(24).default(6),
      }),
    )
    .query(({ ctx, input }) => {
      const baseQuery = ctx.db
        .select({
          id: recipes.id,
          title: recipes.title,
          description: recipes.description,
          image: recipes.image,
          difficulty: recipes.difficulty,
          servings: recipes.servings,
          slug: recipes.slug,
          time: recipes.time,
          publishedAt: recipes.publishedAt,
          avgRating: sql<number>`CAST(ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) as float)`,
          ratingsCount: sql<number>`CAST(COUNT(DISTINCT ${recipe_ratings.id}) as int)`,
          viewsCount: recipeViewsCount(),
          bookmarksCount: sql<number>`CAST(COUNT(DISTINCT ${recipe_bookmarks.id}) as int)`,
        })
        .from(recipes)
        .leftJoin(recipe_ratings, eq(recipe_ratings.recipeId, recipes.id))
        .leftJoin(recipe_bookmarks, eq(recipe_bookmarks.recipeId, recipes.id))
        .where(
          and(
            isNotNull(recipes.publishedAt),
            input.mode === "specific"
              ? input.recipeIds.length
                ? inArray(recipes.id, input.recipeIds)
                : sql`1 = 0`
              : undefined,
          ),
        )
        .groupBy(recipes.id);

      if (input.mode === "specific") {
        if (!input.recipeIds.length) return [];

        return baseQuery.orderBy(
          sql`array_position(ARRAY[${sql.join(
            input.recipeIds.map((id) => sql`${id}`),
            sql`, `,
          )}]::int[], ${recipes.id})`,
        );
      }

      if (input.mode === "most_recent") {
        return baseQuery.orderBy(desc(recipes.createdAt)).limit(input.limit);
      }

      if (input.mode === "most_liked") {
        return baseQuery
          .orderBy(
            desc(sql`COALESCE(AVG(${recipe_ratings.score}), 0)`),
            desc(sql`COUNT(DISTINCT ${recipe_ratings.id})`),
            desc(recipes.createdAt),
          )
          .limit(input.limit);
      }

      if (input.mode === "most_viewed") {
        return baseQuery
          .orderBy(desc(recipeViewsCount()), desc(recipes.createdAt))
          .limit(input.limit);
      }

      if (input.mode === "trending") {
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

        return baseQuery
          .orderBy(desc(recipeViewsCount(weekAgo)), desc(recipes.createdAt))
          .limit(input.limit);
      }

      if (input.mode === "most_bookmarked") {
        return baseQuery
          .orderBy(
            desc(sql`COUNT(DISTINCT ${recipe_bookmarks.id})`),
            desc(recipes.createdAt),
          )
          .limit(input.limit);
      }

      return baseQuery.orderBy(sql`RANDOM()`).limit(input.limit);
    }),

  getRecipesByQuery: publicProcedure
    .input(z.string().min(3).max(MAX_SEARCH_LENGTH))
    .query(({ ctx, input: searchQuery }) => {
      return ctx.db.query.recipes.findMany({
        columns: {
          id: true,
          title: true,
          slug: true,
          image: true,
          time: true,
          difficulty: true,
        },
        where: and(
          ilike(recipes.title, `%${searchQuery}%`),
          isNotNull(recipes.publishedAt),
        ),
        orderBy: (recipes, { desc }) => [desc(recipes.createdAt)],
        limit: 10,
      });
    }),

  getInfiniteAllRecipes: publicProcedure
    .input(
      z.object({
        limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
        cursor: recipeCursorSchema.optional(),
        sortBy: z.enum(["title", "createdAt"]).default("createdAt"),
      }),
    )
    .query(async ({ ctx, input }) => {
      const query = ctx.db
        .select({
          id: recipes.id,
          title: recipes.title,
          description: recipes.description,
          image: recipes.image,
          createdAt: recipes.createdAt,
          slug: recipes.slug,
          time: recipes.time,
          difficulty: recipes.difficulty,
          servings: recipes.servings,
          createdAtCursor: sql<string>`${recipes.createdAt}::text`,
          avgRating: sql<number>`CAST(ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) as float)`,
          ratingsCount: sql<number>`CAST(COUNT(DISTINCT ${recipe_ratings.id}) as int)`,
        })
        .from(recipes)
        .leftJoin(recipe_ratings, eq(recipe_ratings.recipeId, recipes.id))
        .innerJoin(
          recipe_categories,
          eq(recipes.id, recipe_categories.recipeId),
        )
        .innerJoin(categories, eq(recipe_categories.categoryId, categories.id))
        .where(
          and(
            isNotNull(recipes.publishedAt),
            isNotNull(categories.publishedAt),
            getRecipeCursorCondition(input.sortBy, input.cursor),
          ),
        )
        .groupBy(recipes.id)
        .orderBy(...getRecipeCursorOrder(input.sortBy))
        .limit(input.limit);

      const results = await query.execute();

      const nextCursor = getNextRecipeCursor(
        input.sortBy,
        results,
        input.limit,
      );

      return {
        recipes: results,
        nextCursor,
      };
    }),

  getTotalRecipesCount: publicProcedure.query(async ({ ctx }) => {
    return (
      (
        await ctx.db
          .select({
            count: count(),
          })
          .from(recipes)
          .where(isNotNull(recipes.publishedAt))
      )[0]?.count ?? 0
    );
  }),

  getRecipesByCategory: publicProcedure
    .input(
      z.object({
        slug: z.string(),
        limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
        offset: z.number().int().min(0).default(0),
      }),
    )
    .query(({ ctx, input }) => {
      return ctx.db
        .select({
          id: recipes.id,
          title: recipes.title,
          description: recipes.description,
          image: recipes.image,
          createdAt: recipes.createdAt,
          slug: recipes.slug,
          time: recipes.time,
          difficulty: recipes.difficulty,
          servings: recipes.servings,
          avgRating: sql<number>`CAST(ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) as float)`,
          ratingsCount: sql<number>`CAST(COUNT(DISTINCT ${recipe_ratings.id}) as int)`,
        })
        .from(recipes)
        .leftJoin(recipe_ratings, eq(recipe_ratings.recipeId, recipes.id))
        .innerJoin(
          recipe_categories,
          eq(recipes.id, recipe_categories.recipeId),
        )
        .innerJoin(categories, eq(recipe_categories.categoryId, categories.id))
        .where(
          and(
            eq(categories.slug, input.slug),
            isNotNull(recipes.publishedAt),
            isNotNull(categories.publishedAt),
          ),
        )
        .groupBy(recipes.id)
        .offset(input.offset)
        .limit(input.limit);
    }),

  getInfiniteRecipesByCategory: publicProcedure
    .input(
      z.object({
        slug: z.string(),
        limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
        cursor: recipeCursorSchema.optional(),
        sortBy: z.enum(["title", "createdAt"]).default("createdAt"),
      }),
    )
    .query(async ({ ctx, input }) => {
      const query = ctx.db
        .select({
          id: recipes.id,
          title: recipes.title,
          description: recipes.description,
          image: recipes.image,
          createdAt: recipes.createdAt,
          slug: recipes.slug,
          time: recipes.time,
          difficulty: recipes.difficulty,
          servings: recipes.servings,
          createdAtCursor: sql<string>`${recipes.createdAt}::text`,
          avgRating: sql<number>`CAST(ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) as float)`,
          ratingsCount: sql<number>`CAST(COUNT(DISTINCT ${recipe_ratings.id}) as int)`,
        })
        .from(recipes)
        .leftJoin(recipe_ratings, eq(recipe_ratings.recipeId, recipes.id))
        .innerJoin(
          recipe_categories,
          eq(recipes.id, recipe_categories.recipeId),
        )
        .innerJoin(categories, eq(recipe_categories.categoryId, categories.id))
        .where(
          and(
            eq(categories.slug, input.slug),
            isNotNull(recipes.publishedAt),
            isNotNull(categories.publishedAt),
            getRecipeCursorCondition(input.sortBy, input.cursor),
          ),
        )
        .groupBy(recipes.id)
        .orderBy(...getRecipeCursorOrder(input.sortBy))
        .limit(input.limit);

      const results = await query.execute();

      const nextCursor = getNextRecipeCursor(
        input.sortBy,
        results,
        input.limit,
      );

      return {
        recipes: results,
        nextCursor,
      };
    }),

  getRecipesByCategoryCount: publicProcedure
    .input(z.string())
    .query(async ({ ctx, input }) => {
      return (
        (
          await ctx.db
            .select({
              count: count(),
            })
            .from(recipes)
            .innerJoin(
              recipe_categories,
              eq(recipes.id, recipe_categories.recipeId),
            )
            .innerJoin(
              categories,
              eq(recipe_categories.categoryId, categories.id),
            )
            .where(
              and(
                eq(categories.slug, input),
                isNotNull(recipes.publishedAt),
                isNotNull(categories.publishedAt),
              ),
            )
        )[0]?.count ?? 0
      );
    }),

  getRecipesByCuisine: publicProcedure
    .input(
      z.object({
        slug: z.string(),
        limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
        offset: z.number().int().min(0).default(0),
      }),
    )
    .query(({ ctx, input }) => {
      return ctx.db
        .select({
          id: recipes.id,
          title: recipes.title,
          description: recipes.description,
          image: recipes.image,
          createdAt: recipes.createdAt,
          slug: recipes.slug,
          time: recipes.time,
          difficulty: recipes.difficulty,
          servings: recipes.servings,
          avgRating: sql<number>`CAST(ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) as float)`,
          ratingsCount: sql<number>`CAST(COUNT(DISTINCT ${recipe_ratings.id}) as int)`,
        })
        .from(recipes)
        .leftJoin(recipe_ratings, eq(recipe_ratings.recipeId, recipes.id))
        .innerJoin(recipe_cuisines, eq(recipes.id, recipe_cuisines.recipeId))
        .innerJoin(cuisines, eq(recipe_cuisines.cuisineId, cuisines.id))
        .where(
          and(
            eq(cuisines.slug, input.slug),
            isNotNull(recipes.publishedAt),
            isNotNull(cuisines.publishedAt),
          ),
        )
        .groupBy(recipes.id)
        .offset(input.offset)
        .limit(input.limit);
    }),

  getInfiniteRecipesByCuisine: publicProcedure
    .input(
      z.object({
        slug: z.string(),
        limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
        cursor: recipeCursorSchema.optional(),
        sortBy: z.enum(["title", "createdAt"]).default("createdAt"),
      }),
    )
    .query(async ({ ctx, input }) => {
      const query = ctx.db
        .select({
          id: recipes.id,
          title: recipes.title,
          description: recipes.description,
          image: recipes.image,
          createdAt: recipes.createdAt,
          slug: recipes.slug,
          time: recipes.time,
          difficulty: recipes.difficulty,
          servings: recipes.servings,
          createdAtCursor: sql<string>`${recipes.createdAt}::text`,
          avgRating: sql<number>`CAST(ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) as float)`,
          ratingsCount: sql<number>`CAST(COUNT(DISTINCT ${recipe_ratings.id}) as int)`,
        })
        .from(recipes)
        .leftJoin(recipe_ratings, eq(recipe_ratings.recipeId, recipes.id))
        .innerJoin(recipe_cuisines, eq(recipes.id, recipe_cuisines.recipeId))
        .innerJoin(cuisines, eq(recipe_cuisines.cuisineId, cuisines.id))
        .where(
          and(
            eq(cuisines.slug, input.slug),
            isNotNull(recipes.publishedAt),
            isNotNull(cuisines.publishedAt),
            getRecipeCursorCondition(input.sortBy, input.cursor),
          ),
        )
        .groupBy(recipes.id)
        .orderBy(...getRecipeCursorOrder(input.sortBy))
        .limit(input.limit);

      const results = await query.execute();

      const nextCursor = getNextRecipeCursor(
        input.sortBy,
        results,
        input.limit,
      );

      return {
        recipes: results,
        nextCursor,
      };
    }),

  getRecipesByCuisineCount: publicProcedure
    .input(z.string())
    .query(async ({ ctx, input }) => {
      return (
        (
          await ctx.db
            .select({
              count: count(),
            })
            .from(recipes)
            .innerJoin(
              recipe_cuisines,
              eq(recipes.id, recipe_cuisines.recipeId),
            )
            .innerJoin(cuisines, eq(recipe_cuisines.cuisineId, cuisines.id))
            .where(
              and(
                eq(cuisines.slug, input),
                isNotNull(recipes.publishedAt),
                isNotNull(cuisines.publishedAt),
              ),
            )
        )[0]?.count ?? 0
      );
    }),
});
