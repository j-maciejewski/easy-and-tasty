import {
  and,
  arrayContains,
  count,
  desc,
  eq,
  exists,
  gte,
  inArray,
  isNotNull,
  lte,
  notExists,
  type SQL,
  sql,
} from "drizzle-orm";
import { z } from "zod";

import { DIETS, recipeDifficultyEnum, recipeFeedModeEnum } from "@/constants";
import {
  getIngredientDescription,
  getIngredientName,
  INGREDIENTS,
} from "@/constants/ingredients";
import { RECIPE_SORTS } from "@/constants/recipeSorts";
import { verifyPreviewToken } from "@/lib/preview";
import { avoidInput } from "@/server/api/avoidInput";
import {
  cursorPage,
  cursorSchema,
  getNextCursor,
  idInput,
  joinedRatings,
  ratingsJoin,
  recipeCardColumns,
  subqueryRatings,
} from "@/server/api/helpers";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import type { db as database } from "@/server/db";
import {
  categories,
  cuisines,
  recipe_bookmarks,
  recipe_categories,
  recipe_cuisines,
  recipe_ingredients,
  recipe_ratings,
  recipeCoViews,
  recipes,
  recipeViewStats,
} from "@/server/db/schema";
import {
  MAX_SEARCH_LENGTH,
  MIN_SEARCH_LENGTH,
  type ParsedSearchQuery,
  parseSearchQuery,
  type RecipeFilters,
  SEARCH_SUGGESTIONS_LIMIT,
} from "@/utils";

const recipeViewsCount = (column: "views" | "recentViews") =>
  sql<number>`COALESCE((
    SELECT ${recipeViewStats[column]} FROM ${recipeViewStats}
    WHERE ${recipeViewStats.recipeId} = ${recipes.id}
  ), 0)`;

const MAX_LIST_LIMIT = 48;
const MAX_SECTION_IDS = 24;

const infiniteRecipesInput = z.object({
  limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
  cursor: cursorSchema,
  sortBy: z.enum(RECIPE_SORTS).default("createdAt"),
  avoid: avoidInput,
});

const recipeFiltersInput = z.object({
  diets: z.array(z.enum(DIETS)).max(DIETS.length).optional(),
  maxTime: z.number().int().min(1).max(1440).optional(),
  difficulty: recipeDifficultyEnum.optional(),
});

const matchesFilters = ({ diets, maxTime, difficulty }: RecipeFilters) =>
  and(
    diets?.length ? arrayContains(recipes.diets, diets) : undefined,
    maxTime ? lte(recipes.time, maxTime) : undefined,
    difficulty ? eq(recipes.difficulty, difficulty) : undefined,
  );

/** Recipes without any of these ingredients, not even as a staple or inside another one */
const containsNone = (db: typeof database, avoid: string[] = []) =>
  avoid.length
    ? notExists(
        db
          .select({ one: sql`1` })
          .from(recipe_ingredients)
          .where(
            and(
              eq(recipe_ingredients.recipeId, recipes.id),
              inArray(recipe_ingredients.ingredient, avoid),
            ),
          ),
      )
    : undefined;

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

// Five imaginary 3.5-star ratings are mixed into every average, so a single
// 5-star rating (3.75) can't beat many high ones. Real scores are at least 1,
// which leaves 0 for recipes without ratings.
const getRatingScores = (db: typeof database) =>
  db
    .select({
      recipeId: recipe_ratings.recipeId,
      score:
        sql<number>`CAST((SUM(${recipe_ratings.score}) + 5 * 3.5) / (COUNT(*) + 5) as float)`.as(
          "score",
        ),
    })
    .from(recipe_ratings)
    .groupBy(recipe_ratings.recipeId)
    .as("rating_scores");

// Filters are EXISTS checks and the shown ratings are subqueries, which
// Postgres runs only for the rows left after the limit. It drops the scores
// join from the plan unless the list is sorted by rating.
const getInfiniteRecipes = async (
  db: typeof database,
  input: z.infer<typeof infiniteRecipesInput>,
  filter?: SQL,
) => {
  const scores = getRatingScores(db);
  const page = cursorPage(
    {
      id: recipes.id,
      title: recipes.title,
      createdAt: recipes.createdAt,
      rating: sql`COALESCE(${scores.score}, 0)`,
      time: recipes.time,
    },
    input.sortBy,
    input.cursor,
  );

  const results = await db
    .select({
      ...recipeCardColumns,
      createdAt: recipes.createdAt,
      cursorValue: page.cursorValue,
      ...subqueryRatings,
    })
    .from(recipes)
    .leftJoin(scores, eq(scores.recipeId, recipes.id))
    .where(
      and(
        isNotNull(recipes.publishedAt),
        filter,
        containsNone(db, input.avoid),
        page.where,
      ),
    )
    .orderBy(...page.orderBy)
    .limit(input.limit);

  return {
    recipes: results,
    nextCursor: getNextCursor(results, input.limit),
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

const hasMainIngredient = (db: typeof database, slug: string) =>
  exists(
    db
      .select({ one: sql`1` })
      .from(recipe_ingredients)
      .where(
        and(
          eq(recipe_ingredients.recipeId, recipes.id),
          eq(recipe_ingredients.ingredient, slug),
          recipe_ingredients.main,
        ),
      ),
  );

const inList = (
  db: typeof database,
  {
    type,
    slug,
  }: { type: keyof typeof taxonomies | "ingredient"; slug: string },
) =>
  type === "ingredient"
    ? hasMainIngredient(db, slug)
    : inPublishedTaxonomy(db, taxonomies[type], slug);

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
      diets: recipes.diets,
      prepTime: recipes.prepTime,
      cookTime: recipes.cookTime,
      content: recipes.content,
      budget: recipes.budget,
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

const searchRecipesInput = recipeFiltersInput.extend({
  query: z.string().max(MAX_SEARCH_LENGTH * 2),
  limit: z.number().int().min(1).max(MAX_LIST_LIMIT).default(12),
  cursor: searchCursorSchema.nullish(),
  avoid: avoidInput,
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
  const filter = and(
    isNotNull(recipes.publishedAt),
    match.where,
    matchesFilters(input),
    containsNone(db, input.avoid),
  );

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
          input.cursor
            ? sql`${position} < (${input.cursor.exact}, ${input.cursor.rank}::real, ${input.cursor.id})`
            : undefined,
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
    .input(idInput)
    .query(async ({ ctx, input: recipeId }) => {
      const ranked = await ctx.db
        .select({ id: recipeCoViews.otherRecipeId })
        .from(recipeCoViews)
        .innerJoin(recipes, eq(recipes.id, recipeCoViews.otherRecipeId))
        .where(
          and(
            eq(recipeCoViews.recipeId, recipeId),
            isNotNull(recipes.publishedAt),
          ),
        )
        .orderBy(desc(recipeCoViews.viewers))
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
            matchesFilters(input),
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
        most_viewed: [desc(recipeViewsCount("views")), newest],
        trending: [desc(recipeViewsCount("recentViews")), newest],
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
    .input(
      z.object({
        query: z.string().min(MIN_SEARCH_LENGTH).max(MAX_SEARCH_LENGTH),
        avoid: avoidInput,
      }),
    )
    .query(async ({ ctx, input }) => {
      const { recipes } = await searchRecipes(ctx.db, {
        ...input,
        limit: SEARCH_SUGGESTIONS_LIMIT,
      });

      return recipes;
    }),

  searchRecipes: publicProcedure
    .input(searchRecipesInput)
    .query(({ ctx, input }) => searchRecipes(ctx.db, input)),

  getInfiniteAllRecipes: publicProcedure
    .input(infiniteRecipesInput.extend(recipeFiltersInput.shape))
    .query(({ ctx, input }) =>
      getInfiniteRecipes(ctx.db, input, matchesFilters(input)),
    ),

  getTotalRecipesCount: publicProcedure
    .input(
      recipeFiltersInput
        .extend({
          avoid: avoidInput,
          list: z
            .object({
              type: z.enum(["category", "cuisine", "ingredient"]),
              slug: z.string(),
            })
            .optional(),
        })
        .default({}),
    )
    .query(({ ctx, input }) =>
      ctx.db.$count(
        recipes,
        and(
          isNotNull(recipes.publishedAt),
          matchesFilters(input),
          input.list && inList(ctx.db, input.list),
          containsNone(ctx.db, input.avoid),
        ),
      ),
    ),

  getRecipesPublishedSince: publicProcedure
    .input(z.iso.datetime())
    .query(({ ctx, input: since }) =>
      getPublishedCards(ctx.db, gte(recipes.publishedAt, new Date(since)))
        .orderBy(desc(recipes.publishedAt))
        .limit(MAX_LIST_LIMIT),
    ),

  // Ingredients that are the main one of a published recipe, by name
  getIngredients: publicProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db
      .select({ slug: recipe_ingredients.ingredient, recipesCount: count() })
      .from(recipe_ingredients)
      .innerJoin(recipes, eq(recipes.id, recipe_ingredients.recipeId))
      .where(and(recipe_ingredients.main, isNotNull(recipes.publishedAt)))
      .groupBy(recipe_ingredients.ingredient);

    return rows
      .filter(({ slug }) => INGREDIENTS[slug])
      .map((row) => ({
        ...row,
        name: getIngredientName(row.slug),
        description: getIngredientDescription(row.slug),
      }))
      .sort((a, b) => a.name.localeCompare(b.name, "en"));
  }),

  getInfiniteRecipesByIngredient: publicProcedure
    .input(infiniteRecipesInput.extend({ slug: z.string() }))
    .query(({ ctx, input }) =>
      getInfiniteRecipes(ctx.db, input, hasMainIngredient(ctx.db, input.slug)),
    ),

  getRecipesByCategory: category.list,
  getInfiniteRecipesByCategory: category.infinite,
  getRecipesByCategoryCount: category.count,
  getRecipesByCuisine: cuisine.list,
  getInfiniteRecipesByCuisine: cuisine.infinite,
  getRecipesByCuisineCount: cuisine.count,
});
