import { and, asc, desc, eq, exists, isNotNull } from "drizzle-orm";
import { z } from "zod";

import { recipeCardColumns, subqueryRatings } from "@/server/api/helpers";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { menu_recipes, menus, recipes } from "@/server/db/schema";

export const publicMenuRouter = createTRPCRouter({
  /** Leaves out menus with no published recipe; their own pages still open */
  getMenus: publicProcedure.query(({ ctx }) =>
    ctx.db
      .select({
        id: menus.id,
        title: menus.title,
        slug: menus.slug,
        description: menus.description,
        image: menus.image,
        updatedAt: menus.updatedAt,
        publishedAt: menus.publishedAt,
      })
      .from(menus)
      .where(
        and(
          isNotNull(menus.publishedAt),
          exists(
            ctx.db
              .select({ id: recipes.id })
              .from(menu_recipes)
              .innerJoin(recipes, eq(menu_recipes.recipeId, recipes.id))
              .where(
                and(
                  eq(menu_recipes.menuId, menus.id),
                  isNotNull(recipes.publishedAt),
                ),
              ),
          ),
        ),
      )
      .orderBy(desc(menus.createdAt), asc(menus.id)),
  ),

  getMenuBySlug: publicProcedure
    .input(z.string())
    .query(async ({ ctx, input: slug }) => {
      const menu = await ctx.db.query.menus.findFirst({
        where: and(eq(menus.slug, slug), isNotNull(menus.publishedAt)),
      });
      if (!menu) return null;

      const menuRecipes = await ctx.db
        .select({
          ...recipeCardColumns,
          ...subqueryRatings,
          course: menu_recipes.course,
        })
        .from(menu_recipes)
        .innerJoin(recipes, eq(menu_recipes.recipeId, recipes.id))
        .where(
          and(eq(menu_recipes.menuId, menu.id), isNotNull(recipes.publishedAt)),
        )
        .orderBy(asc(menu_recipes.position));

      return { ...menu, recipes: menuRecipes };
    }),
});
