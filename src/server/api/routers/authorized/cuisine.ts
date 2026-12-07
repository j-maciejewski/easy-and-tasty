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
import { CACHE_TAGS } from "@/lib/cacheTags";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { cuisines, recipe_cuisines } from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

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

      revalidateContent(CACHE_TAGS.cuisines);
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

      revalidateContent(CACHE_TAGS.cuisines);
    }),

  publishCuisine: authorizedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(cuisines)
        .set({
          publishedAt: sql`COALESCE(${cuisines.publishedAt}, now())`,
        })
        .where(eq(cuisines.id, input));

      revalidateContent(CACHE_TAGS.cuisines);
    }),

  unpublishCuisine: authorizedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(cuisines)
        .set({
          publishedAt: null,
        })
        .where(eq(cuisines.id, input));

      revalidateContent(CACHE_TAGS.cuisines);
    }),

  deleteCuisine: authorizedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input: cuisineId }) => {
      // Unlink recipes first: the FK has no ON DELETE action. Recipes remain.
      await ctx.db.transaction(async (tx) => {
        await tx
          .delete(recipe_cuisines)
          .where(eq(recipe_cuisines.cuisineId, cuisineId));
        await tx.delete(cuisines).where(eq(cuisines.id, cuisineId));
      });

      revalidateContent(CACHE_TAGS.cuisines);
    }),

  bulkSetPublished: authorizedProcedure
    .input(
      z.object({
        ids: z.number().positive().array().min(1),
        published: z.boolean(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(cuisines)
        .set({ publishedAt: input.published ? new Date() : null })
        .where(
          and(
            inArray(cuisines.id, input.ids),
            input.published ? isNull(cuisines.publishedAt) : undefined,
          ),
        );

      revalidateContent(CACHE_TAGS.cuisines);
    }),

  bulkDelete: authorizedProcedure
    .input(z.object({ ids: z.number().positive().array().min(1) }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.transaction(async (tx) => {
        await tx
          .delete(recipe_cuisines)
          .where(inArray(recipe_cuisines.cuisineId, input.ids));
        await tx.delete(cuisines).where(inArray(cuisines.id, input.ids));
      });

      revalidateContent(CACHE_TAGS.cuisines);
    }),
});
