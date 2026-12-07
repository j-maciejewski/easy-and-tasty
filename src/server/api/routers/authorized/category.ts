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
import { categories, recipe_categories } from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

export const authorizedCategoryRouter = createTRPCRouter({
  getCategory: authorizedProcedure.input(z.number()).query(({ ctx, input }) => {
    return ctx.db.query.categories.findFirst({
      orderBy: (categories, { asc }) => [asc(categories.name)],
      where: eq(categories.id, input),
    });
  }),

  getCategories: authorizedProcedure.query(({ ctx }) => {
    return ctx.db
      .select({
        ...getTableColumns(categories),
        recipesCount: count(recipe_categories.id),
      })
      .from(categories)
      .leftJoin(
        recipe_categories,
        eq(recipe_categories.categoryId, categories.id),
      )
      .groupBy(categories.id)
      .orderBy(asc(categories.name));
  }),

  addCategory: authorizedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        slug: slugSchema,
        description: z.string().min(1),
        published: z.boolean().default(false),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(categories).values({
        name: input.name,
        slug: input.slug,
        description: input.description,
        publishedAt: input.published ? new Date() : null,
      });

      revalidateContent(CACHE_TAGS.categories);
    }),

  editCategory: authorizedProcedure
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
        .update(categories)
        .set({
          name: input.name,
          slug: input.slug,
          description: input.description,
          publishedAt: input.published
            ? sql`COALESCE(${categories.publishedAt}, now())`
            : null,
        })
        .where(eq(categories.id, input.id));

      revalidateContent(CACHE_TAGS.categories);
    }),

  publishCategory: authorizedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(categories)
        .set({
          publishedAt: sql`COALESCE(${categories.publishedAt}, now())`,
        })
        .where(eq(categories.id, input));

      revalidateContent(CACHE_TAGS.categories);
    }),

  unpublishCategory: authorizedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(categories)
        .set({
          publishedAt: null,
        })
        .where(eq(categories.id, input));

      revalidateContent(CACHE_TAGS.categories);
    }),

  deleteCategory: authorizedProcedure
    .input(z.number().positive())
    .mutation(async ({ ctx, input: categoryId }) => {
      // Unlink recipes first: the FK has no ON DELETE action. Recipes remain.
      await ctx.db.transaction(async (tx) => {
        await tx
          .delete(recipe_categories)
          .where(eq(recipe_categories.categoryId, categoryId));
        await tx.delete(categories).where(eq(categories.id, categoryId));
      });

      revalidateContent(CACHE_TAGS.categories);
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
        .update(categories)
        .set({ publishedAt: input.published ? new Date() : null })
        .where(
          and(
            inArray(categories.id, input.ids),
            input.published ? isNull(categories.publishedAt) : undefined,
          ),
        );

      revalidateContent(CACHE_TAGS.categories);
    }),

  bulkDelete: authorizedProcedure
    .input(z.object({ ids: z.number().positive().array().min(1) }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.transaction(async (tx) => {
        await tx
          .delete(recipe_categories)
          .where(inArray(recipe_categories.categoryId, input.ids));
        await tx.delete(categories).where(inArray(categories.id, input.ids));
      });

      revalidateContent(CACHE_TAGS.categories);
    }),
});
