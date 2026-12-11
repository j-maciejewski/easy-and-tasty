import {
  and,
  asc,
  count,
  eq,
  getTableColumns,
  inArray,
  isNull,
  sql,
} from "drizzle-orm";
import { z } from "zod";

import { slugSchema } from "@/constants/formSchemas";
import { CACHE_TAGS, cuisineCacheTags } from "@/lib/cacheTags";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import type { db } from "@/server/db";
import { cuisines, recipe_cuisines, recipes } from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

// Read before mutating: an edit can change the slug and a delete unlinks the recipes.
const getCuisinesCacheTags = async (database: typeof db, ids: number[]) => {
  const [cuisinesSlugs, linkedRecipes] = await Promise.all([
    database
      .select({ slug: cuisines.slug })
      .from(cuisines)
      .where(inArray(cuisines.id, ids)),
    database
      .selectDistinct({ slug: recipes.slug })
      .from(recipe_cuisines)
      .innerJoin(recipes, eq(recipes.id, recipe_cuisines.recipeId))
      .where(inArray(recipe_cuisines.cuisineId, ids)),
  ]);

  return cuisineCacheTags(
    cuisinesSlugs.map(({ slug }) => slug),
    linkedRecipes.map(({ slug }) => slug),
  );
};

export const authorizedCuisineRouter = createTRPCRouter({
  getCuisine: authorizedProcedure.input(z.number()).query(({ ctx, input }) => {
    return ctx.db.query.cuisines.findFirst({
      orderBy: (cuisines, { asc }) => [asc(cuisines.name)],
      where: eq(cuisines.id, input),
    });
  }),

  getCuisines: authorizedProcedure.query(({ ctx }) => {
    return ctx.db
      .select({
        ...getTableColumns(cuisines),
        recipesCount: count(recipe_cuisines.id),
      })
      .from(cuisines)
      .leftJoin(recipe_cuisines, eq(recipe_cuisines.cuisineId, cuisines.id))
      .groupBy(cuisines.id)
      .orderBy(asc(cuisines.name));
  }),

  addCuisine: authorizedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        slug: slugSchema,
        description: z.string().min(1),
        published: z.boolean().default(false),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(cuisines).values({
        name: input.name,
        slug: input.slug,
        description: input.description,
        publishedAt: input.published ? new Date() : null,
      });

      revalidateContent(...cuisineCacheTags([input.slug], []));
    }),

  editCuisine: authorizedProcedure
    .input(
      z.object({
        id: z.number().positive(),
        name: z.string().min(1),
        slug: slugSchema,
        description: z.string().min(1),
        published: z.boolean().default(false),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const tags = await getCuisinesCacheTags(ctx.db, [input.id]);

      await ctx.db
        .update(cuisines)
        .set({
          name: input.name,
          slug: input.slug,
          description: input.description,
          publishedAt: input.published
            ? sql`COALESCE(${cuisines.publishedAt}, now())`
            : null,
        })
        .where(eq(cuisines.id, input.id));

      revalidateContent(...tags, CACHE_TAGS.cuisine(input.slug));
    }),

  publishCuisine: authorizedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input }) => {
      const tags = await getCuisinesCacheTags(ctx.db, [input]);

      await ctx.db
        .update(cuisines)
        .set({
          publishedAt: sql`COALESCE(${cuisines.publishedAt}, now())`,
        })
        .where(eq(cuisines.id, input));

      revalidateContent(...tags);
    }),

  unpublishCuisine: authorizedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input }) => {
      const tags = await getCuisinesCacheTags(ctx.db, [input]);

      await ctx.db
        .update(cuisines)
        .set({
          publishedAt: null,
        })
        .where(eq(cuisines.id, input));

      revalidateContent(...tags);
    }),

  deleteCuisine: authorizedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input: cuisineId }) => {
      const tags = await getCuisinesCacheTags(ctx.db, [cuisineId]);

      // Unlink recipes first: the FK has no ON DELETE action. Recipes remain.
      await ctx.db.transaction(async (tx) => {
        await tx
          .delete(recipe_cuisines)
          .where(eq(recipe_cuisines.cuisineId, cuisineId));
        await tx.delete(cuisines).where(eq(cuisines.id, cuisineId));
      });

      revalidateContent(...tags);
    }),

  bulkSetPublished: authorizedProcedure
    .input(
      z.object({
        ids: z.number().positive().array().min(1),
        published: z.boolean(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const tags = await getCuisinesCacheTags(ctx.db, input.ids);

      await ctx.db
        .update(cuisines)
        .set({ publishedAt: input.published ? new Date() : null })
        .where(
          and(
            inArray(cuisines.id, input.ids),
            input.published ? isNull(cuisines.publishedAt) : undefined,
          ),
        );

      revalidateContent(...tags);
    }),

  bulkDelete: authorizedProcedure
    .input(z.object({ ids: z.number().positive().array().min(1) }))
    .mutation(async ({ ctx, input }) => {
      const tags = await getCuisinesCacheTags(ctx.db, input.ids);

      await ctx.db.transaction(async (tx) => {
        await tx
          .delete(recipe_cuisines)
          .where(inArray(recipe_cuisines.cuisineId, input.ids));
        await tx.delete(cuisines).where(inArray(cuisines.id, input.ids));
      });

      revalidateContent(...tags);
    }),
});
