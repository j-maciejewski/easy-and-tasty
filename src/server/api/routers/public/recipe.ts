import {
  and,
  asc,
  count,
  desc,
  eq,
  exists,
  gte,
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
import {
  MAX_SEARCH_LENGTH,
  MIN_SEARCH_LENGTH,
  type ParsedSearchQuery,
  parseSearchQuery,
  SEARCH_SUGGESTIONS_LIMIT,
} from "@/utils/searchQuery";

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

const infiniteRecipesInput = z.object({
  limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
  cursor: recipeCursorSchema.optional(),
  sortBy: z.enum(["title", "createdAt"]).default("createdAt"),
});

// One recipe's rating summary, joined LATERAL so it is computed only for the
// rows that make it past the filters and limit.
const getRatingsLateral = (db: typeof database) =>
  db
    .select({
      avgRating:
        sql<number>`CAST(ROUND(COALESCE(AVG(${recipe_ratings.score}), 0), 2) as float)`.as(
          "avg_rating",
        ),
      ratingsCount: sql<number>`CAST(COUNT(*) as int)`.as("ratings_count"),
    })
    .from(recipe_ratings)
    .where(eq(recipe_ratings.recipeId, recipes.id))
    .as("ratings");

// Filters are EXISTS checks and ratings are aggregated per row in a LATERAL
// subquery (rather than joins + GROUP BY) so Postgres can walk the sort index
// and stop at the limit instead of aggregating every published recipe first.
const getInfiniteRecipes = async (
  db: typeof database,
  input: z.infer<typeof infiniteRecipesInput>,
  filter: SQL,
) => {
  const ratings = getRatingsLateral(db);

  const results = await db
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
      avgRating: ratings.avgRating,
      ratingsCount: ratings.ratingsCount,
    })
    .from(recipes)
    .innerJoinLateral(ratings, sql`true`)
    .where(
      and(
        isNotNull(recipes.publishedAt),
        filter,
        getRecipeCursorCondition(input.sortBy, input.cursor),
      ),
    )
    .orderBy(...getRecipeCursorOrder(input.sortBy))
    .limit(input.limit);

  return {
    recipes: results,
    nextCursor: getNextRecipeCursor(input.sortBy, results, input.limit),
  };
};

const recipeTaxonomies = (
  link: typeof recipe_categories | typeof recipe_cuisines,
  linkColumn:
    | typeof recipe_categories.categoryId
    | typeof recipe_cuisines.cuisineId,
  taxonomy: typeof categories | typeof cuisines,
) =>
  sql<{ name: string; slug: string }[]>`(
    SELECT COALESCE(
      jsonb_agg(jsonb_build_object('name', ${taxonomy.name}, 'slug', ${taxonomy.slug}) ORDER BY ${taxonomy.name}),
      '[]'::jsonb
    )
    FROM ${link}
    INNER JOIN ${taxonomy} ON ${taxonomy.id} = ${linkColumn}
    WHERE ${link.recipeId} = ${recipes.id} AND ${taxonomy.publishedAt} IS NOT NULL
  )`;

// Ratings, categories and cuisines are each aggregated in their own subquery.
// Joining all three and grouping would build ratings × categories × cuisines
// rows per recipe and need DISTINCT to undo the duplication.
const getRecipeDetails = async (
  db: typeof database,
  where: SQL | undefined,
) => {
  const ratings = getRatingsLateral(db);

  const [recipe] = await db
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
      avgRating: ratings.avgRating,
      ratingsCount: ratings.ratingsCount,
      categories: recipeTaxonomies(
        recipe_categories,
        recipe_categories.categoryId,
        categories,
      ),
      cuisines: recipeTaxonomies(
        recipe_cuisines,
        recipe_cuisines.cuisineId,
        cuisines,
      ),
    })
    .from(recipes)
    .innerJoinLateral(ratings, sql`true`)
    .where(where)
    .limit(1);

  return recipe ?? null;
};

// Results that match the query as typed rank above ones that only match with
// every word read as a prefix, so "past" lists pasta after anything with
// "paste" rather than mixed in by rank.
const searchCursorSchema = z.object({
  exact: z.boolean(),
  rank: z.number(),
  id: z.number(),
});

const searchRecipesInput = z.object({
  query: z.string().max(MAX_SEARCH_LENGTH * 2),
  limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
  cursor: searchCursorSchema.optional(),
});

// The parsed queries are built once in a one-row subquery and referenced by
// name rather than repeated in every clause. `match` ORs them so the filter
// reads each recipe's vector once and is answered by a single GIN scan.
const getSearchMatch = ({ text, prefix }: ParsedSearchQuery) => {
  const exact = sql`websearch_to_tsquery('english', ${text})`;
  const terms = prefix
    ? sql`(SELECT q.exact, q.exact || q.prefix AS match, q.prefix FROM (SELECT ${exact} AS exact, to_tsquery('english', ${prefix}) AS prefix) AS q) AS search_terms`
    : sql`(SELECT ${exact} AS exact, ${exact} AS match, ${exact} AS prefix) AS search_terms`;
  const isExact = sql<boolean>`(${recipes.searchVector} @@ search_terms.exact)`;

  return {
    terms,
    isExact,
    where: sql`${recipes.searchVector} @@ search_terms.match`,
    rank: sql<number>`ts_rank(${recipes.searchVector}, CASE WHEN ${isExact} THEN search_terms.exact ELSE search_terms.prefix END)`,
  };
};

const searchRecipes = async (
  db: typeof database,
  input: z.infer<typeof searchRecipesInput>,
) => {
  const query = parseSearchQuery(input.query);

  if (query.text.length < MIN_SEARCH_LENGTH) {
    return { query: query.text, recipes: [], nextCursor: null, total: 0 };
  }

  const match = getSearchMatch(query);
  const filter = and(isNotNull(recipes.publishedAt), match.where);

  const ratings = getRatingsLateral(db);

  // `rank` is a float4; the cursor sends it back cast to the same type so the
  // comparison sees the exact value Postgres produced
  const position = sql`(${match.isExact}, ${match.rank}, ${recipes.id})`;

  const [results, total] = await Promise.all([
    db
      .select({
        id: recipes.id,
        title: recipes.title,
        description: recipes.description,
        image: recipes.image,
        slug: recipes.slug,
        time: recipes.time,
        difficulty: recipes.difficulty,
        servings: recipes.servings,
        avgRating: ratings.avgRating,
        ratingsCount: ratings.ratingsCount,
        isExact: match.isExact,
        rank: match.rank,
      })
      .from(recipes)
      .innerJoin(match.terms, sql`true`)
      .innerJoinLateral(ratings, sql`true`)
      .where(
        and(
          filter,
          input.cursor &&
            sql`${position} < (${input.cursor.exact}, ${input.cursor.rank}::real, ${input.cursor.id})`,
        ),
      )
      .orderBy(desc(match.isExact), desc(match.rank), desc(recipes.id))
      .limit(input.limit),
    // Only the first page shows a count
    input.cursor
      ? null
      : db
          .select({ count: count() })
          .from(recipes)
          .innerJoin(match.terms, sql`true`)
          .where(filter)
          .then(([row]) => row?.count ?? 0),
  ]);

  const last = results[results.length - 1];

  return {
    query: query.text,
    recipes: results.map(({ isExact: _, rank: __, ...recipe }) => recipe),
    nextCursor:
      last && results.length === input.limit
        ? { exact: last.isExact, rank: last.rank, id: last.id }
        : null,
    total,
  };
};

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
      const ratings = ctx.db
        .select({
          avg: sql<number | null>`AVG(${recipe_ratings.score})`.as(
            "rating_avg",
          ),
          count: sql<number>`CAST(COUNT(*) as int)`.as("rating_count"),
        })
        .from(recipe_ratings)
        .where(eq(recipe_ratings.recipeId, recipes.id))
        .as("ratings");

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
          avgRating: sql<number>`CAST(ROUND(COALESCE(${ratings.avg}, 0), 2) as float)`,
          ratingsCount: ratings.count,
        })
        .from(recipes)
        .leftJoinLateral(ratings, sql`true`)
        .where(
          and(
            isNotNull(recipes.publishedAt),
            input.mode === "specific"
              ? input.recipeIds.length
                ? inArray(recipes.id, input.recipeIds)
                : sql`1 = 0`
              : undefined,
          ),
        );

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
            desc(sql`COALESCE(${ratings.avg}, 0)`),
            desc(ratings.count),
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
            desc(
              sql`(SELECT COUNT(*) FROM ${recipe_bookmarks} WHERE ${recipe_bookmarks.recipeId} = ${recipes.id})`,
            ),
            desc(recipes.createdAt),
          )
          .limit(input.limit);
      }

      return baseQuery.orderBy(sql`RANDOM()`).limit(input.limit);
    }),

  getRecipesByQuery: publicProcedure
    .input(z.string().min(MIN_SEARCH_LENGTH).max(MAX_SEARCH_LENGTH))
    .query(async ({ ctx, input }) => {
      const { recipes } = await searchRecipes(ctx.db, {
        query: input,
        limit: SEARCH_SUGGESTIONS_LIMIT,
      });

      return recipes;
    }),

  searchRecipes: publicProcedure
    .input(searchRecipesInput)
    .query(({ ctx, input }) => searchRecipes(ctx.db, input)),

  getInfiniteAllRecipes: publicProcedure
    .input(infiniteRecipesInput)
    .query(({ ctx, input }) =>
      getInfiniteRecipes(
        ctx.db,
        input,
        exists(
          ctx.db
            .select({ one: sql`1` })
            .from(recipe_categories)
            .innerJoin(
              categories,
              eq(recipe_categories.categoryId, categories.id),
            )
            .where(
              and(
                eq(recipe_categories.recipeId, recipes.id),
                isNotNull(categories.publishedAt),
              ),
            ),
        ),
      ),
    ),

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
    .input(infiniteRecipesInput.extend({ slug: z.string() }))
    .query(({ ctx, input }) =>
      getInfiniteRecipes(
        ctx.db,
        input,
        exists(
          ctx.db
            .select({ one: sql`1` })
            .from(recipe_categories)
            .innerJoin(
              categories,
              eq(recipe_categories.categoryId, categories.id),
            )
            .where(
              and(
                eq(recipe_categories.recipeId, recipes.id),
                eq(categories.slug, input.slug),
                isNotNull(categories.publishedAt),
              ),
            ),
        ),
      ),
    ),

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
    .input(infiniteRecipesInput.extend({ slug: z.string() }))
    .query(({ ctx, input }) =>
      getInfiniteRecipes(
        ctx.db,
        input,
        exists(
          ctx.db
            .select({ one: sql`1` })
            .from(recipe_cuisines)
            .innerJoin(cuisines, eq(recipe_cuisines.cuisineId, cuisines.id))
            .where(
              and(
                eq(recipe_cuisines.recipeId, recipes.id),
                eq(cuisines.slug, input.slug),
                isNotNull(cuisines.publishedAt),
              ),
            ),
        ),
      ),
    ),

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
