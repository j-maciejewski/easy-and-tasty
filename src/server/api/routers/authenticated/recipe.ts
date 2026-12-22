import { and, desc, eq, isNotNull, ne, sql } from "drizzle-orm";
import { z } from "zod";

import {
  assertPublished,
  engagementLimits,
  limitEngagement,
} from "@/server/api/engagement";
import {
  type Database,
  joinedRatings,
  ratingsJoin,
  recipeCardColumns,
  subqueryRatings,
} from "@/server/api/helpers";
import { authenticatedProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  events,
  recipe_bookmarks,
  recipe_ratings,
  recipes,
} from "@/server/db/schema";
import { revalidateRecipeRating } from "@/server/revalidate";

const revalidateRatedRecipe = async (db: Database, recipeId: number) => {
  const recipe = await db.query.recipes.findFirst({
    columns: { slug: true },
    where: eq(recipes.id, recipeId),
  });

  if (recipe) revalidateRecipeRating(recipe.slug);
};

const ownedBy = (
  table: typeof recipe_bookmarks | typeof recipe_ratings,
  recipeId: number,
  userId: string,
) => and(eq(table.recipeId, recipeId), eq(table.userId, userId));

const lastViewedAt = sql<Date>`MAX(${events.createdAt})`;

export const authenticatedRecipeRouter = createTRPCRouter({
  getRecentlyViewed: authenticatedProcedure.query(({ ctx }) => {
    return ctx.db
      .select({
        ...recipeCardColumns,
        // Subqueries, because joining ratings would multiply the view rows
        ...subqueryRatings,
        lastViewedAt,
      })
      .from(events)
      .innerJoin(recipes, eq(events.entityId, recipes.id))
      .where(
        and(
          eq(events.userId, ctx.user.id),
          eq(events.type, "view"),
          eq(events.entityType, "recipe"),
          isNotNull(recipes.publishedAt),
        ),
      )
      .groupBy(recipes.id)
      .orderBy(desc(lastViewedAt))
      .limit(12);
  }),

  // Detaches the reader's account from their tracked events instead of
  // deleting them, so site-wide view counts stay intact.
  clearViewHistory: authenticatedProcedure.mutation(async ({ ctx }) => {
    await ctx.db
      .update(events)
      .set({ userId: null })
      .where(eq(events.userId, ctx.user.id));
  }),

  bookmarkRecipe: authenticatedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input: recipeId }) => {
      await assertPublished(ctx.db, "recipe", recipeId);
      await limitEngagement(engagementLimits.toggles, ctx.user.id);
      await ctx.db
        .insert(recipe_bookmarks)
        .values({ recipeId, userId: ctx.user.id })
        .onConflictDoNothing();
    }),

  unbookmarkRecipe: authenticatedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input: recipeId }) => {
      await limitEngagement(engagementLimits.toggles, ctx.user.id);
      await ctx.db
        .delete(recipe_bookmarks)
        .where(ownedBy(recipe_bookmarks, recipeId, ctx.user.id));
    }),

  getBookmarkedRecipes: authenticatedProcedure.query(async ({ ctx }) => {
    return await ctx.db
      .select({
        ...recipeCardColumns,
        ...joinedRatings,
        bookmarkedAt: recipe_bookmarks.id,
      })
      .from(recipe_bookmarks)
      .innerJoin(recipes, eq(recipe_bookmarks.recipeId, recipes.id))
      .leftJoin(recipe_ratings, ratingsJoin)
      .where(
        and(
          eq(recipe_bookmarks.userId, ctx.user.id),
          isNotNull(recipes.publishedAt),
        ),
      )
      .groupBy(recipes.id, recipe_bookmarks.id)
      .orderBy(sql`${recipe_bookmarks.id} DESC`);
  }),

  isRecipeBookmarked: authenticatedProcedure
    .input(z.number().positive())
    .query(async ({ ctx, input: recipeId }) => {
      const bookmark = await ctx.db
        .select({ id: recipe_bookmarks.id })
        .from(recipe_bookmarks)
        .where(ownedBy(recipe_bookmarks, recipeId, ctx.user.id))
        .limit(1);

      return bookmark.length > 0;
    }),

  getUserRating: authenticatedProcedure
    .input(z.number().positive())
    .query(async ({ ctx, input: recipeId }) => {
      const rating = await ctx.db
        .select({ score: recipe_ratings.score })
        .from(recipe_ratings)
        .where(ownedBy(recipe_ratings, recipeId, ctx.user.id))
        .limit(1);

      return rating[0]?.score ?? null;
    }),

  rateRecipe: authenticatedProcedure
    .input(
      z.object({
        score: z.number().int().min(1).max(5),
        recipeId: z.number().positive(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await assertPublished(ctx.db, "recipe", input.recipeId);
      await limitEngagement(engagementLimits.ratings, ctx.user.id);

      const changed = await ctx.db
        .insert(recipe_ratings)
        .values({
          score: input.score,
          recipeId: input.recipeId,
          userId: ctx.user.id,
        })
        .onConflictDoUpdate({
          target: [recipe_ratings.userId, recipe_ratings.recipeId],
          set: { score: input.score },
          setWhere: ne(recipe_ratings.score, input.score),
        })
        .returning({ id: recipe_ratings.id });

      if (changed.length) await revalidateRatedRecipe(ctx.db, input.recipeId);
    }),

  unrateRecipe: authenticatedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input: recipeId }) => {
      await limitEngagement(engagementLimits.ratings, ctx.user.id);
      const deleted = await ctx.db
        .delete(recipe_ratings)
        .where(ownedBy(recipe_ratings, recipeId, ctx.user.id))
        .returning({ id: recipe_ratings.id });

      if (deleted.length) await revalidateRatedRecipe(ctx.db, recipeId);
    }),
});
