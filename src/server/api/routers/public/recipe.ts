import {
  and,
  count,
  desc,
  eq,
  exists,
  gte,
  inArray,
  isNotNull,
  lte,
  type SQL,
  sql,
} from "drizzle-orm";
import { alias, unionAll } from "drizzle-orm/pg-core";
import { z } from "zod";

import { recipeDifficultyEnum, recipeFeedModeEnum } from "@/constants";
import { verifyPreviewToken } from "@/lib/preview";
import {
  cursorPage,
  cursorSchema,
  daysAgo,
  getNextCursor,
  joinedRatings,
  ratingsJoin,
  recipeCardColumns,
  ts,
} from "@/server/api/helpers";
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
} from "@/utils";

const recipeViewsCount = (since?: Date) =>
  sql<number>`(
    SELECT CAST(COUNT(*) as int) FROM ${events}
    WHERE ${events.type} = 'view'
      AND ${events.entityType} = 'recipe'
      AND ${events.entityId} = ${recipes.id}
      ${since ? sql`AND ${events.createdAt} >= ${ts(since)}` : sql``}
  )`;

const MAX_LIST_LIMIT = 48;
const MAX_SECTION_IDS = 24;

const infiniteRecipesInput = z.object({
  limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
  cursor: cursorSchema.optional(),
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
  filter?: SQL,
) => {
  const ratings = getRatingsLateral(db);
  const page = cursorPage(recipes, input.sortBy, input.cursor);

  const results = await db
    .select({
      ...recipeCardColumns,
      createdAt: recipes.createdAt,
      createdAtCursor: page.createdAtCursor,
      avgRating: ratings.avgRating,
      ratingsCount: ratings.ratingsCount,
    })
    .from(recipes)
    .innerJoinLateral(ratings, sql`true`)
    .where(and(isNotNull(recipes.publishedAt), filter, page.where))
    .orderBy(...page.orderBy)
    .limit(input.limit);

  return {
    recipes: results,
    nextCursor: getNextCursor(input.sortBy, results, input.limit),
  };
};

const getPublishedCards = (db: typeof database, where?: SQL) =>
  db
    .select({
      ...recipeCardColumns,
      publishedAt: recipes.publishedAt,
      ...joinedRatings,
    })
    .from(recipes)
    .leftJoin(recipe_ratings, ratingsJoin)
    .where(and(isNotNull(recipes.publishedAt), where))
    .groupBy(recipes.id);

const taxonomies = {
  category: {
    link: recipe_categories,
    linkColumn: recipe_categories.categoryId,
    table: categories,
  },
  cuisine: {
    link: recipe_cuisines,
    linkColumn: recipe_cuisines.cuisineId,
    table: cuisines,
  },
};

type Taxonomy = (typeof taxonomies)[keyof typeof taxonomies];

// Recipe linked to a published category/cuisine, optionally a specific one.
const inPublishedTaxonomy = (
  db: typeof database,
  { link, linkColumn, table }: Taxonomy,
  slug?: string,
) =>
  exists(
    db
      .select({ one: sql`1` })
      .from(link)
      .innerJoin(table, eq(linkColumn, table.id))
      .where(
        and(
          eq(link.recipeId, recipes.id),
          slug === undefined ? undefined : eq(table.slug, slug),
          isNotNull(table.publishedAt),
        ),
      ),
  );

const taxonomyListInput = z.object({
  slug: z.string(),
  limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
  offset: z.number().int().min(0).default(0),
});

const publishedInTaxonomy = (table: Taxonomy["table"], slug: string) =>
  and(
    eq(table.slug, slug),
    isNotNull(recipes.publishedAt),
    isNotNull(table.publishedAt),
  );

const getRecipesByTaxonomy = (
  db: typeof database,
  { link, linkColumn, table }: Taxonomy,
  input: z.infer<typeof taxonomyListInput>,
) =>
  db
    .select({
      ...recipeCardColumns,
      createdAt: recipes.createdAt,
      ...joinedRatings,
    })
    .from(recipes)
    .leftJoin(recipe_ratings, ratingsJoin)
    .innerJoin(link, eq(recipes.id, link.recipeId))
    .innerJoin(table, eq(linkColumn, table.id))
    .where(publishedInTaxonomy(table, input.slug))
    .groupBy(recipes.id)
    .orderBy(desc(recipes.createdAt), desc(recipes.id))
    .offset(input.offset)
    .limit(input.limit);

const countRecipesByTaxonomy = async (
  db: typeof database,
  { link, linkColumn, table }: Taxonomy,
  slug: string,
) => {
  const [row] = await db
    .select({ count: count() })
    .from(recipes)
    .innerJoin(link, eq(recipes.id, link.recipeId))
    .innerJoin(table, eq(linkColumn, table.id))
    .where(publishedInTaxonomy(table, slug));

  return row?.count ?? 0;
};

const recipeTaxonomies = ({ link, linkColumn, table }: Taxonomy) =>
  sql<{ name: string; slug: string }[]>`(
    SELECT COALESCE(
      jsonb_agg(jsonb_build_object('name', ${table.name}, 'slug', ${table.slug}) ORDER BY ${table.name}),
      '[]'::jsonb
    )
    FROM ${link}
    INNER JOIN ${table} ON ${table.id} = ${linkColumn}
    WHERE ${link.recipeId} = ${recipes.id} AND ${table.publishedAt} IS NOT NULL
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
      ...recipeCardColumns,
      content: recipes.content,
      createdAt: recipes.createdAt,
      updatedAt: recipes.updatedAt,
      publishedAt: recipes.publishedAt,
      avgRating: ratings.avgRating,
      ratingsCount: ratings.ratingsCount,
      categories: recipeTaxonomies(taxonomies.category),
      cuisines: recipeTaxonomies(taxonomies.cuisine),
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
        ...recipeCardColumns,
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

const taxonomyProcedures = (taxonomy: Taxonomy) => ({
  list: publicProcedure
    .input(taxonomyListInput)
    .query(({ ctx, input }) => getRecipesByTaxonomy(ctx.db, taxonomy, input)),

  infinite: publicProcedure
    .input(infiniteRecipesInput.extend({ slug: z.string() }))
    .query(({ ctx, input }) =>
      getInfiniteRecipes(
        ctx.db,
        input,
        inPublishedTaxonomy(ctx.db, taxonomy, input.slug),
      ),
    ),

  count: publicProcedure
    .input(z.string())
    .query(({ ctx, input }) => countRecipesByTaxonomy(ctx.db, taxonomy, input)),
});

const category = taxonomyProcedures(taxonomies.category);
const cuisine = taxonomyProcedures(taxonomies.cuisine);

export const publicRecipeRouter = createTRPCRouter({
  // Recipes opened by the same visitors (same day, or same account) who
  // opened this one
  getAlsoViewed: publicProcedure
    .input(z.number().int().positive())
    .query(async ({ ctx, input: recipeId }) => {
      const thisView = alias(events, "this_view");
      const otherView = alias(events, "other_view");
      const since = daysAgo(90);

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

      const results = await getPublishedCards(
        ctx.db,
        inArray(
          recipes.id,
          ranked.map((row) => row.id),
        ),
      );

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
      return getPublishedCards(ctx.db)
        .orderBy(sql`RANDOM()`)
        .limit(recipesCount);
    }),

  getRecipesForSection: publicProcedure
    .input(
      z.object({
        mode: recipeFeedModeEnum,
        recipeIds: z
          .array(z.number().int().positive())
          .max(MAX_SECTION_IDS)
          .default([]),
        limit: z.number().int().min(1).max(24).default(6),
        maxTime: z.number().int().min(1).max(1440).optional(),
        difficulty: recipeDifficultyEnum.optional(),
      }),
    )
    .query(({ ctx, input }) => {
      if (input.mode === "specific" && !input.recipeIds.length) return [];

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
          ...recipeCardColumns,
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
              ? inArray(recipes.id, input.recipeIds)
              : undefined,
            input.maxTime ? lte(recipes.time, input.maxTime) : undefined,
            input.difficulty
              ? eq(recipes.difficulty, input.difficulty)
              : undefined,
          ),
        );

      if (input.mode === "specific") {
        return baseQuery.orderBy(
          sql`array_position(ARRAY[${sql.join(
            input.recipeIds.map((id) => sql`${id}`),
            sql`, `,
          )}]::int[], ${recipes.id})`,
        );
      }

      const newest = desc(recipes.createdAt);
      const orderings: Record<typeof input.mode, SQL[]> = {
        most_recent: [newest],
        most_liked: [
          desc(sql`COALESCE(${ratings.avg}, 0)`),
          desc(ratings.count),
          newest,
        ],
        most_viewed: [desc(recipeViewsCount()), newest],
        trending: [desc(recipeViewsCount(daysAgo(7))), newest],
        most_bookmarked: [
          desc(
            sql`(SELECT COUNT(*) FROM ${recipe_bookmarks} WHERE ${recipe_bookmarks.recipeId} = ${recipes.id})`,
          ),
          newest,
        ],
        random: [sql`RANDOM()`],
        // Seeded by the DB date, so the pick holds all day across cache refreshes
        daily: [sql`md5(${recipes.id}::text || CURRENT_DATE::text)`],
      };

      return baseQuery.orderBy(...orderings[input.mode]).limit(input.limit);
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
    .query(({ ctx, input }) => getInfiniteRecipes(ctx.db, input)),

  getTotalRecipesCount: publicProcedure.query(({ ctx }) =>
    ctx.db.$count(recipes, isNotNull(recipes.publishedAt)),
  ),

  getRecipesPublishedSince: publicProcedure
    .input(z.iso.datetime())
    .query(({ ctx, input: since }) =>
      getPublishedCards(ctx.db, gte(recipes.publishedAt, new Date(since)))
        .orderBy(desc(recipes.publishedAt))
        .limit(MAX_LIST_LIMIT),
    ),

  getRecipesByCategory: category.list,
  getInfiniteRecipesByCategory: category.infinite,
  getRecipesByCategoryCount: category.count,
  getRecipesByCuisine: cuisine.list,
  getInfiniteRecipesByCuisine: cuisine.infinite,
  getRecipesByCuisineCount: cuisine.count,
});
