import { desc } from "drizzle-orm";

import { env } from "@/env";
import { getHomeSections } from "@/server/api/helpers";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  articles,
  categories,
  cuisines,
  menus,
  recipe_categories,
  recipe_cuisines,
  recipes,
} from "@/server/db/schema";

import { findBrokenContent } from "./findBrokenContent";

const itemColumns = (
  table:
    | typeof recipes
    | typeof articles
    | typeof categories
    | typeof cuisines
    | typeof menus,
) => ({ id: table.id, slug: table.slug, publishedAt: table.publishedAt });

const contentColumns = <T extends typeof recipes | typeof articles>(
  table: T,
) => ({
  ...itemColumns(table),
  title: table.title,
  image: table.image,
  content: table.content,
});

export const authorizedBrokenContentRouter = createTRPCRouter({
  getBrokenContent: authorizedProcedure.query(async ({ ctx: { db } }) => {
    const [
      recipeRows,
      articleRows,
      categoryRows,
      cuisineRows,
      menuRows,
      categoryLinks,
      cuisineLinks,
      homeSections,
    ] = await Promise.all([
      db
        .select({
          ...contentColumns(recipes),
          time: recipes.time,
          difficulty: recipes.difficulty,
        })
        .from(recipes),
      db
        .select(contentColumns(articles))
        .from(articles)
        .orderBy(desc(articles.createdAt)),
      db.select(itemColumns(categories)).from(categories),
      db.select(itemColumns(cuisines)).from(cuisines),
      db.select(itemColumns(menus)).from(menus),
      db
        .select({
          recipeId: recipe_categories.recipeId,
          id: recipe_categories.categoryId,
        })
        .from(recipe_categories),
      db
        .select({
          recipeId: recipe_cuisines.recipeId,
          id: recipe_cuisines.cuisineId,
        })
        .from(recipe_cuisines),
      getHomeSections(db),
    ]);

    return findBrokenContent({
      siteUrl: env.NEXT_PUBLIC_APP_URL,
      recipes: recipeRows,
      articles: articleRows,
      categories: { items: categoryRows, links: categoryLinks },
      cuisines: { items: cuisineRows, links: cuisineLinks },
      menus: menuRows,
      homeSections,
    });
  }),
});
