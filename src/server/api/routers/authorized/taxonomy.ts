import { TRPCError } from "@trpc/server";
import {
  and,
  asc,
  count,
  countDistinct,
  eq,
  getTableColumns,
  inArray,
  notExists,
  notInArray,
  type SQL,
} from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { z } from "zod";

import { categoryFormSchema } from "@/constants";
import {
  CACHE_TAGS,
  categoryCacheTags,
  cuisineCacheTags,
} from "@/lib/cacheTags";
import {
  bulkPublishWhere,
  type Database,
  idsInput,
  keepPublishedAt,
  withUniqueConflict,
} from "@/server/api/helpers";
import { authorizedProcedure } from "@/server/api/trpc";
import {
  categories,
  cuisines,
  recipe_categories,
  recipe_cuisines,
  recipes,
} from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

const otherCategoryLink = alias(recipe_categories, "other_link");
const otherCuisineLink = alias(recipe_cuisines, "other_link");

const taxonomies = {
  category: {
    table: categories,
    link: recipe_categories,
    linkColumn: recipe_categories.categoryId,
    otherLink: otherCategoryLink,
    otherLinkColumn: otherCategoryLink.categoryId,
    cacheTags: categoryCacheTags,
    tag: CACHE_TAGS.category,
  },
  cuisine: {
    table: cuisines,
    link: recipe_cuisines,
    linkColumn: recipe_cuisines.cuisineId,
    otherLink: otherCuisineLink,
    otherLinkColumn: otherCuisineLink.cuisineId,
    cacheTags: cuisineCacheTags,
    tag: CACHE_TAGS.cuisine,
  },
};

const taxonomyInput = categoryFormSchema.extend({
  published: z.boolean().default(false),
});

/** Admin procedures that categories and cuisines share. */
export const taxonomyAdminProcedures = (kind: keyof typeof taxonomies) => {
  const {
    table,
    link,
    linkColumn,
    otherLink,
    otherLinkColumn,
    cacheTags,
    tag,
  } = taxonomies[kind];

  // Read before mutating: an edit can change the slug and a delete unlinks the recipes.
  const getCacheTags = async (database: Database, ids: number[]) => {
    const [slugs, linkedRecipes] = await Promise.all([
      database
        .select({ slug: table.slug })
        .from(table)
        .where(inArray(table.id, ids)),
      database
        .selectDistinct({ slug: recipes.slug })
        .from(link)
        .innerJoin(recipes, eq(recipes.id, link.recipeId))
        .where(inArray(linkColumn, ids)),
    ]);

    return cacheTags(
      slugs.map(({ slug }) => slug),
      linkedRecipes.map(({ slug }) => slug),
    );
  };

  const setPublished = async (
    database: Database,
    ids: number[],
    publishedAt: Date | SQL | null,
    where = inArray(table.id, ids),
  ) => {
    const tags = await getCacheTags(database, ids);

    await database.update(table).set({ publishedAt }).where(where);

    revalidateContent(...tags);
  };

  // Unlink recipes first: the FK has no ON DELETE action. Recipes remain, but
  // only while each keeps at least one other link.
  const deleteByIds = async (database: Database, ids: number[]) => {
    const tags = await getCacheTags(database, ids);

    await database.transaction(async (tx) => {
      const [orphaned] = await tx
        .select({ count: countDistinct(link.recipeId) })
        .from(link)
        .where(
          and(
            inArray(linkColumn, ids),
            notExists(
              tx
                .select({ id: otherLink.id })
                .from(otherLink)
                .where(
                  and(
                    eq(otherLink.recipeId, link.recipeId),
                    notInArray(otherLinkColumn, ids),
                  ),
                ),
            ),
          ),
        );

      if (orphaned?.count) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: `${orphaned.count} ${orphaned.count === 1 ? "recipe" : "recipes"} would be left without a ${kind}. Assign ${orphaned.count === 1 ? "it" : "them"} another ${kind} first.`,
        });
      }

      await tx.delete(link).where(inArray(linkColumn, ids));
      await tx.delete(table).where(inArray(table.id, ids));
    });

    revalidateContent(...tags);
  };

  return {
    get: authorizedProcedure.input(z.number()).query(async ({ ctx, input }) => {
      const [item] = await ctx.db
        .select()
        .from(table)
        .where(eq(table.id, input));

      return item;
    }),

    list: authorizedProcedure.query(({ ctx }) =>
      ctx.db
        .select({ ...getTableColumns(table), recipesCount: count(link.id) })
        .from(table)
        .leftJoin(link, eq(linkColumn, table.id))
        .groupBy(table.id)
        .orderBy(asc(table.name)),
    ),

    add: authorizedProcedure
      .input(taxonomyInput)
      .mutation(async ({ ctx, input }) => {
        await withUniqueConflict(() =>
          ctx.db.insert(table).values({
            name: input.name,
            slug: input.slug,
            description: input.description,
            publishedAt: input.published ? new Date() : null,
          }),
        );

        revalidateContent(...cacheTags([input.slug], []));
      }),

    edit: authorizedProcedure
      .input(taxonomyInput.extend({ id: z.number().positive() }))
      .mutation(async ({ ctx, input }) => {
        const tags = await getCacheTags(ctx.db, [input.id]);

        await withUniqueConflict(() =>
          ctx.db
            .update(table)
            .set({
              name: input.name,
              slug: input.slug,
              description: input.description,
              publishedAt: input.published
                ? keepPublishedAt(table.publishedAt)
                : null,
            })
            .where(eq(table.id, input.id)),
        );

        revalidateContent(...tags, tag(input.slug));
      }),

    publish: authorizedProcedure
      .input(z.number().positive())
      .mutation(({ ctx, input }) =>
        setPublished(ctx.db, [input], keepPublishedAt(table.publishedAt)),
      ),

    unpublish: authorizedProcedure
      .input(z.number().positive())
      .mutation(({ ctx, input }) => setPublished(ctx.db, [input], null)),

    delete: authorizedProcedure
      .input(z.number().positive())
      .mutation(({ ctx, input }) => deleteByIds(ctx.db, [input])),

    bulkSetPublished: authorizedProcedure
      .input(z.object({ ids: idsInput, published: z.boolean() }))
      .mutation(({ ctx, input }) =>
        setPublished(
          ctx.db,
          input.ids,
          input.published ? new Date() : null,
          bulkPublishWhere(table, input.ids, input.published),
        ),
      ),

    bulkDelete: authorizedProcedure
      .input(z.object({ ids: idsInput }))
      .mutation(({ ctx, input }) => deleteByIds(ctx.db, input.ids)),
  };
};
