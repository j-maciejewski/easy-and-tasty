import { TRPCError } from "@trpc/server";
import { and, asc, eq, inArray } from "drizzle-orm";
import { z } from "zod";

import { menuFormSchema } from "@/constants";
import { menuCacheTags } from "@/lib/cacheTags";
import {
  idInput,
  isUnchangedSince,
  keepPublishedAt,
  type Transaction,
  withUniqueConflict,
} from "@/server/api/helpers";
import {
  contentAdminProcedures,
  listProcedure,
} from "@/server/api/routers/authorized/contentAdmin";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { menu_recipes, menus, recipes } from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

const content = contentAdminProcedures({
  type: "menu",
  table: menus,
  cacheTags: menuCacheTags,
  // menu_recipe rows cascade
  deleteWithRelations: async (tx, ids) => {
    await tx.delete(menus).where(inArray(menus.id, ids));
  },
});

type MenuInput = z.infer<typeof menuFormSchema>;

const toMenuValues = (input: MenuInput) => ({
  title: input.title,
  slug: input.slug,
  image: input.image,
  description: input.description,
});

const insertRecipes = async (
  tx: Transaction,
  menuId: number,
  items: MenuInput["recipes"],
) => {
  const ids = items.map(({ id }) => id);
  const found = await tx
    .select({ id: recipes.id })
    .from(recipes)
    .where(inArray(recipes.id, ids));
  if (found.length < ids.length) {
    throw new TRPCError({
      code: "CONFLICT",
      message:
        "A recipe on this menu was deleted, so your edits weren't saved. Copy them, then reload the page to get the latest version.",
    });
  }

  await tx.insert(menu_recipes).values(
    items.map(({ id, course }, position) => ({
      menuId,
      recipeId: id,
      course,
      position,
    })),
  );
};

export const authorizedMenuRouter = createTRPCRouter({
  getMenus: listProcedure(menus),

  getMenuById: authorizedProcedure
    .input(idInput)
    .query(async ({ ctx, input: menuId }) => {
      const menu = await ctx.db.query.menus.findFirst({
        where: eq(menus.id, menuId),
      });
      if (!menu) return null;

      const menuRecipes = await ctx.db
        .select({
          id: recipes.id,
          title: recipes.title,
          publishedAt: recipes.publishedAt,
          course: menu_recipes.course,
        })
        .from(menu_recipes)
        .innerJoin(recipes, eq(menu_recipes.recipeId, recipes.id))
        .where(eq(menu_recipes.menuId, menuId))
        .orderBy(asc(menu_recipes.position));

      return { ...menu, recipes: menuRecipes };
    }),

  addMenu: authorizedProcedure
    .input(menuFormSchema)
    .mutation(async ({ ctx, input }) => {
      const id = await withUniqueConflict(() =>
        ctx.db.transaction(async (tx) => {
          const [inserted] = await tx
            .insert(menus)
            .values({
              ...toMenuValues(input),
              publishedAt: input.published ? new Date() : null,
            })
            .returning({ id: menus.id });

          if (inserted) await insertRecipes(tx, inserted.id, input.recipes);

          return inserted?.id;
        }),
      );

      revalidateContent(...menuCacheTags([input.slug]));

      return { id };
    }),

  editMenu: authorizedProcedure
    .input(
      menuFormSchema.extend({ id: idInput, updatedAt: z.date().nullable() }),
    )
    .mutation(async ({ ctx, input }) => {
      // Read before updating: the slug can change.
      const previousSlugs = await content.getSlugs(ctx.db, [input.id]);

      const updatedAt = new Date();

      await withUniqueConflict(() =>
        ctx.db.transaction(async (tx) => {
          const [updated] = await tx
            .update(menus)
            .set({
              ...toMenuValues(input),
              publishedAt: input.published
                ? keepPublishedAt(menus.publishedAt)
                : null,
              updatedAt,
            })
            .where(
              and(
                eq(menus.id, input.id),
                isUnchangedSince(menus.updatedAt, input.updatedAt),
              ),
            )
            .returning({ id: menus.id });

          if (!updated) throw await content.getEditError(tx, input.id);

          await tx
            .delete(menu_recipes)
            .where(eq(menu_recipes.menuId, input.id));
          await insertRecipes(tx, input.id, input.recipes);
        }),
      );

      revalidateContent(...menuCacheTags([...previousSlugs, input.slug]));

      return { updatedAt };
    }),

  publishMenu: content.publish,
  unpublishMenu: content.unpublish,
  deleteMenu: content.delete,
  bulkSetPublished: content.bulkSetPublished,
  bulkDelete: content.bulkDelete,
});
