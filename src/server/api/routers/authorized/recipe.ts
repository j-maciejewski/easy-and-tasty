import {
  and,
  type Column,
  desc,
  eq,
  gte,
  ilike,
  inArray,
  sql,
} from "drizzle-orm";
import { z } from "zod";

import {
  cookTimeSchema,
  descriptionSchema,
  FIELD_LIMITS,
  fitsTotalTime,
  imageSchema,
  positiveIntSchema,
  prepTimeSchema,
  recipeContentSchema,
  recipeDietsSchema,
  recipeTitleSchema,
} from "@/constants";
import {
  CACHE_TAGS,
  changesSuggestedRecipes,
  recipeCacheTags,
} from "@/lib/cacheTags";
import {
  containsPattern,
  countAll,
  createSummaryStats,
  type Database,
  idInput,
  idsInput,
  isUnchangedSince,
  keepPublishedAt,
  orderInput,
  pageInput,
  recipeCardColumns,
  statusFilter,
  statusInput,
  subqueryRatings,
  type Transaction,
  toPagination,
  withUniqueConflict,
} from "@/server/api/helpers";
import {
  contentAdminProcedures,
  previewLinkProcedure,
} from "@/server/api/routers/authorized/contentAdmin";
import { getRecipesOrderBy } from "@/server/api/routers/authorized/recipeSort";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  budgetEnum,
  comment_likes,
  comments,
  difficultyEnum,
  events,
  recipe_bookmarks,
  recipe_categories,
  recipe_cuisines,
  recipe_ingredients,
  recipe_ratings,
  recipes,
  users,
} from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";
import { diffIds, slugify } from "@/utils";
import { matchRecipeIngredients } from "@/utils/matchRecipeIngredients";

const deleteRecipesWithRelations = async (tx: Transaction, ids: number[]) => {
  await tx.delete(recipe_ratings).where(inArray(recipe_ratings.recipeId, ids));
  await tx
    .delete(comment_likes)
    .where(
      inArray(
        comment_likes.commentId,
        tx
          .select({ id: comments.id })
          .from(comments)
          .where(inArray(comments.recipeId, ids)),
      ),
    );
  await tx.delete(comments).where(inArray(comments.recipeId, ids));
  await tx
    .delete(recipe_bookmarks)
    .where(inArray(recipe_bookmarks.recipeId, ids));
  await tx
    .delete(events)
    .where(and(eq(events.entityType, "recipe"), inArray(events.entityId, ids)));
  await tx
    .delete(recipe_categories)
    .where(inArray(recipe_categories.recipeId, ids));
  await tx
    .delete(recipe_cuisines)
    .where(inArray(recipe_cuisines.recipeId, ids));
  await tx.delete(recipes).where(inArray(recipes.id, ids));
};

const content = contentAdminProcedures({
  type: "recipe",
  table: recipes,
  cacheTags: (slugs) => [
    ...recipeCacheTags(slugs),
    CACHE_TAGS.suggestedRecipes,
  ],
  deleteWithRelations: deleteRecipesWithRelations,
});

const links = {
  category: {
    table: recipe_categories,
    column: recipe_categories.categoryId,
    insert: (
      tx: Database | Transaction,
      rows: { recipeId: number; id: number }[],
    ) =>
      tx
        .insert(recipe_categories)
        .values(rows.map(({ recipeId, id }) => ({ recipeId, categoryId: id })))
        .onConflictDoNothing()
        .returning({ recipeId: recipe_categories.recipeId }),
  },
  cuisine: {
    table: recipe_cuisines,
    column: recipe_cuisines.cuisineId,
    insert: (
      tx: Database | Transaction,
      rows: { recipeId: number; id: number }[],
    ) =>
      tx
        .insert(recipe_cuisines)
        .values(rows.map(({ recipeId, id }) => ({ recipeId, cuisineId: id })))
        .onConflictDoNothing()
        .returning({ recipeId: recipe_cuisines.recipeId }),
  },
};

type Link = (typeof links)[keyof typeof links];

const linkedIds = (column: Column, alias: string) =>
  sql<
    number[]
  >`COALESCE(json_agg(DISTINCT ${column} ORDER BY ${column} NULLS LAST) FILTER (WHERE ${column} IS NOT NULL), '[]')`.as(
    alias,
  );

const taxonomyIds = {
  categoryIds: linkedIds(recipe_categories.categoryId, "category_ids"),
  cuisineIds: linkedIds(recipe_cuisines.cuisineId, "cuisine_ids"),
};

const syncLinks = async (
  tx: Transaction,
  link: Link,
  recipeId: number,
  current: number[],
  next: number[],
) => {
  const { added, removed } = diffIds(current, next);

  if (added.length > 0) {
    await link.insert(
      tx,
      added.map((id) => ({ recipeId, id })),
    );
  }

  if (removed.length > 0) {
    await tx
      .delete(link.table)
      .where(
        and(eq(link.table.recipeId, recipeId), inArray(link.column, removed)),
      );
  }
};

const saveIngredients = async (
  tx: Transaction,
  recipeId: number,
  recipe: { title: string; content: string },
) => {
  await tx
    .delete(recipe_ingredients)
    .where(eq(recipe_ingredients.recipeId, recipeId));

  const matched = matchRecipeIngredients(recipe);
  if (matched.length > 0) {
    await tx
      .insert(recipe_ingredients)
      .values(matched.map((ingredient) => ({ recipeId, ...ingredient })));
  }
};

const bulkLink = async (
  database: Database,
  link: Link,
  ids: number[],
  taxonomyId: number,
) => {
  const linked = await link.insert(
    database,
    ids.map((recipeId) => ({ recipeId, id: taxonomyId })),
  );

  if (linked.length > 0) {
    // Bumped so that a save from an editor opened earlier can't drop the new link.
    const touched = await database
      .update(recipes)
      .set({ updatedAt: new Date() })
      .where(
        inArray(
          recipes.id,
          linked.map(({ recipeId }) => recipeId),
        ),
      )
      .returning({ slug: recipes.slug });

    revalidateContent(...recipeCacheTags(touched.map(({ slug }) => slug)));
  }
};

const linkIdsInput = z
  .number()
  .int()
  .positive()
  .array()
  .min(1)
  .transform((ids) => [...new Set(ids)]);

const recipeInput = z
  .object({
    title: recipeTitleSchema,
    image: imageSchema,
    description: descriptionSchema(FIELD_LIMITS.description),
    content: recipeContentSchema,
    categories: linkIdsInput,
    cuisines: linkIdsInput,
    difficulty: z.enum(difficultyEnum.enumValues),
    diets: recipeDietsSchema,
    // Editors opened before this field existed omit it, which leaves the column as it is.
    budget: z.enum(budgetEnum.enumValues).nullish(),
    time: positiveIntSchema("Time must be at least 1 minute."),
    prepTime: prepTimeSchema,
    cookTime: cookTimeSchema,
    servings: positiveIntSchema("The dish should have at least 1 serving."),
    published: z.boolean(),
  })
  .refine(...fitsTotalTime);

const toRecipeValues = (input: z.infer<typeof recipeInput>) => ({
  title: input.title,
  image: input.image,
  description: input.description,
  content: input.content,
  difficulty: input.difficulty,
  diets: input.diets,
  budget: input.budget,
  servings: input.servings,
  time: input.time,
  prepTime: input.prepTime,
  cookTime: input.cookTime,
});

export const authorizedRecipeRouter = createTRPCRouter({
  getSummaryStats: authorizedProcedure.query(async ({ ctx }) => {
    const stats = createSummaryStats(ctx.db);
    const ratingAvg = sql<number>`CAST(ROUND(AVG(${recipe_ratings.score}), 2) as float)`;
    const recipeRef = {
      id: recipes.id,
      title: recipes.title,
      slug: recipes.slug,
    };

    const [
      content,
      commentActivity,
      bookmarkActivity,
      views,
      topViewed,
      recentComments,
      recentBookmarks,
      [ratingTotals],
      ratingDistribution,
      lowestRated,
      mostDiscussed,
    ] = await Promise.all([
      stats.contentTotals(recipes),
      stats.activity(comments, comments.createdAt),
      stats.activity(recipe_bookmarks, recipe_bookmarks.createdAt),
      stats.viewActivity("recipe"),
      stats.topViewed(recipes, "recipe"),
      ctx.db
        .select({
          id: comments.id,
          text: comments.text,
          createdAt: comments.createdAt,
          recipe: recipeRef,
          user: { name: users.name },
        })
        .from(comments)
        .innerJoin(recipes, eq(comments.recipeId, recipes.id))
        .leftJoin(users, eq(comments.userId, users.id))
        .orderBy(desc(comments.createdAt))
        .limit(6),
      ctx.db
        .select({
          id: recipe_bookmarks.id,
          createdAt: recipe_bookmarks.createdAt,
          recipe: recipeRef,
          user: { name: users.name },
        })
        .from(recipe_bookmarks)
        .innerJoin(recipes, eq(recipe_bookmarks.recipeId, recipes.id))
        .leftJoin(users, eq(recipe_bookmarks.userId, users.id))
        .orderBy(desc(recipe_bookmarks.createdAt))
        .limit(6),
      ctx.db
        .select({
          count: countAll,
          average: sql<number>`CAST(COALESCE(ROUND(AVG(${recipe_ratings.score}), 2), 0) as float)`,
        })
        .from(recipe_ratings),
      ctx.db
        .select({ score: recipe_ratings.score, count: countAll })
        .from(recipe_ratings)
        .groupBy(recipe_ratings.score),
      ctx.db
        .select({ ...recipeRef, average: ratingAvg, count: countAll })
        .from(recipe_ratings)
        .innerJoin(recipes, eq(recipe_ratings.recipeId, recipes.id))
        .groupBy(recipes.id)
        .having(sql`COUNT(*) >= 3 AND AVG(${recipe_ratings.score}) <= 3`)
        .orderBy(ratingAvg, desc(countAll))
        .limit(5),
      ctx.db
        .select({ ...recipeRef, comments: countAll })
        .from(comments)
        .innerJoin(recipes, eq(comments.recipeId, recipes.id))
        .where(gte(comments.createdAt, stats.last30d))
        .groupBy(recipes.id)
        .orderBy(desc(countAll))
        .limit(5),
    ]);

    return {
      content,
      totals: {
        comments: commentActivity.totals,
        bookmarks: bookmarkActivity.totals,
        views: views.totals,
      },
      trend: stats.trend({
        comments: commentActivity.byDay,
        bookmarks: bookmarkActivity.byDay,
        views: views.byDay,
      }),
      topViewed,
      recentComments,
      recentBookmarks,
      ratings: {
        count: ratingTotals?.count ?? 0,
        average: ratingTotals?.average ?? 0,
        distribution: [5, 4, 3, 2, 1].map((score) => ({
          score,
          count:
            ratingDistribution.find((entry) => entry.score === score)?.count ??
            0,
        })),
        lowestRated,
        mostDiscussed,
      },
    };
  }),

  getPreviewLink: previewLinkProcedure("recipe", recipes),

  getRecipe: authorizedProcedure
    .input(idInput)
    .query(async ({ ctx, input }) => {
      const results = await ctx.db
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
          ...taxonomyIds,
        })
        .from(recipes)
        .where(eq(recipes.id, input))
        .leftJoin(recipe_categories, eq(recipe_categories.recipeId, recipes.id))
        .leftJoin(recipe_cuisines, eq(recipe_cuisines.recipeId, recipes.id))
        .groupBy(recipes.id);

      return results[0];
    }),

  getRecipes: authorizedProcedure
    .input(
      z.object({
        title: z.string().optional(),
        ...orderInput,
        ...pageInput,
        status: statusInput,
        categoryId: z.number().int().positive().optional(),
        cuisineId: z.number().int().positive().optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const where = and(
        input.title
          ? ilike(recipes.title, containsPattern(input.title))
          : undefined,
        statusFilter(recipes.publishedAt, input.status),
        input.categoryId === undefined
          ? undefined
          : inArray(
              recipes.id,
              ctx.db
                .select({ id: recipe_categories.recipeId })
                .from(recipe_categories)
                .where(eq(recipe_categories.categoryId, input.categoryId)),
            ),
        input.cuisineId === undefined
          ? undefined
          : inArray(
              recipes.id,
              ctx.db
                .select({ id: recipe_cuisines.recipeId })
                .from(recipe_cuisines)
                .where(eq(recipe_cuisines.cuisineId, input.cuisineId)),
            ),
      );

      const [results, totalResults] = await Promise.all([
        ctx.db
          .select({
            ...recipeCardColumns,
            createdAt: recipes.createdAt,
            updatedAt: recipes.updatedAt,
            publishedAt: recipes.publishedAt,
            // Correlated subqueries: aggregating over the joined rows would fan
            // out (ratings x comments x bookmarks x categories x cuisines).
            avgRating: subqueryRatings.avgRating.as("avg_rating"),
            ratingsCount: subqueryRatings.ratingsCount.as("ratings_count"),
            commentsCount:
              sql<number>`CAST((SELECT COUNT(*) FROM ${comments} WHERE ${comments.recipeId} = ${recipes.id}) as int)`.as(
                "comments_count",
              ),
            bookmarksCount:
              sql<number>`CAST((SELECT COUNT(*) FROM ${recipe_bookmarks} WHERE ${recipe_bookmarks.recipeId} = ${recipes.id}) as int)`.as(
                "bookmarks_count",
              ),
            ...taxonomyIds,
          })
          .from(recipes)
          .where(where)
          .leftJoin(
            recipe_categories,
            eq(recipe_categories.recipeId, recipes.id),
          )
          .leftJoin(recipe_cuisines, eq(recipe_cuisines.recipeId, recipes.id))
          .groupBy(recipes.id)
          .orderBy(getRecipesOrderBy(input.orderBy, input.orderDir), recipes.id)
          .offset((input.page - 1) * input.limit)
          .limit(input.limit),
        ctx.db
          .select({ total: sql<number>`CAST(COUNT(*) as float)` })
          .from(recipes)
          .where(where),
      ]);

      const total = totalResults[0]?.total;

      return {
        results,
        pagination: total ? toPagination(total, input.page, input.limit) : null,
      };
    }),

  addRecipe: authorizedProcedure
    .input(recipeInput)
    .mutation(async ({ ctx, input }) => {
      const slug = slugify(input.title);
      const created = await withUniqueConflict(() =>
        ctx.db.transaction(async (tx) => {
          const [inserted] = await tx
            .insert(recipes)
            .values({
              ...toRecipeValues(input),
              slug,
              publishedAt: input.published ? new Date() : null,
            })
            .returning({ id: recipes.id });

          if (inserted) {
            const toRows = (ids: number[]) =>
              ids.map((id) => ({ recipeId: inserted.id, id }));

            await links.cuisine.insert(tx, toRows(input.cuisines));
            await links.category.insert(tx, toRows(input.categories));
            await saveIngredients(tx, inserted.id, input);
          }

          return { id: inserted?.id };
        }),
      );

      revalidateContent(
        ...recipeCacheTags([slug]),
        ...(input.published ? [CACHE_TAGS.suggestedRecipes] : []),
      );

      return created;
    }),

  editRecipe: authorizedProcedure
    .input(recipeInput.extend({ id: idInput, updatedAt: z.date().nullable() }))
    .mutation(async ({ ctx, input }) => {
      const [previous] = await ctx.db
        .select({ ...recipeCardColumns, publishedAt: recipes.publishedAt })
        .from(recipes)
        .where(eq(recipes.id, input.id));
      // A published recipe keeps its URL when renamed; drafts follow the title.
      const slug = previous?.publishedAt ? previous.slug : slugify(input.title);
      const updatedAt = new Date();

      await withUniqueConflict(() =>
        ctx.db.transaction(async (tx) => {
          const [updated] = await tx
            .update(recipes)
            .set({
              ...toRecipeValues(input),
              slug,
              publishedAt: input.published
                ? keepPublishedAt(recipes.publishedAt)
                : null,
              updatedAt,
            })
            .where(
              and(
                eq(recipes.id, input.id),
                isUnchangedSince(recipes.updatedAt, input.updatedAt),
              ),
            )
            .returning({ id: recipes.id });

          if (!updated) throw await content.getEditError(tx, input.id);

          await saveIngredients(tx, input.id, input);

          const [current] = await tx
            .select({ id: recipes.id, ...taxonomyIds })
            .from(recipes)
            .where(eq(recipes.id, input.id))
            .leftJoin(
              recipe_categories,
              eq(recipe_categories.recipeId, recipes.id),
            )
            .leftJoin(recipe_cuisines, eq(recipe_cuisines.recipeId, recipes.id))
            .groupBy(recipes.id);

          if (current) {
            await syncLinks(
              tx,
              links.category,
              input.id,
              current.categoryIds,
              input.categories,
            );
            await syncLinks(
              tx,
              links.cuisine,
              input.id,
              current.cuisineIds,
              input.cuisines,
            );
          }
        }),
      );

      revalidateContent(
        ...recipeCacheTags(previous ? [previous.slug, slug] : [slug]),
        ...(changesSuggestedRecipes(
          previous && { ...previous, published: !!previous.publishedAt },
          { ...toRecipeValues(input), published: input.published },
        )
          ? [CACHE_TAGS.suggestedRecipes]
          : []),
      );

      return { updatedAt };
    }),

  publishRecipe: content.publish,
  unpublishRecipe: content.unpublish,
  deleteRecipe: content.delete,
  bulkSetPublished: content.bulkSetPublished,
  bulkDelete: content.bulkDelete,

  bulkAddCategory: authorizedProcedure
    .input(z.object({ ids: idsInput, categoryId: idInput }))
    .mutation(({ ctx, input }) =>
      bulkLink(ctx.db, links.category, input.ids, input.categoryId),
    ),

  bulkAddCuisine: authorizedProcedure
    .input(z.object({ ids: idsInput, cuisineId: idInput }))
    .mutation(({ ctx, input }) =>
      bulkLink(ctx.db, links.cuisine, input.ids, input.cuisineId),
    ),
});
