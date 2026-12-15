import { asc, type Column, desc, type SQL, sql } from "drizzle-orm";

import { recipes } from "@/server/db/schema";

type RecipeColumnSortKey =
  | "id"
  | "title"
  | "slug"
  | "description"
  | "difficulty"
  | "servings"
  | "time"
  | "createdAt"
  | "updatedAt"
  | "publishedAt";

const recipeSortColumns: Record<RecipeColumnSortKey, Column> = {
  id: recipes.id,
  title: recipes.title,
  slug: recipes.slug,
  description: recipes.description,
  difficulty: recipes.difficulty,
  servings: recipes.servings,
  time: recipes.time,
  createdAt: recipes.createdAt,
  updatedAt: recipes.updatedAt,
  publishedAt: recipes.publishedAt,
};

// Select aliases of the correlated subqueries in getRecipes, so they can only
// be ordered by name.
const recipeAggregateSortKeys = [
  "avg_rating",
  "ratings_count",
  "comments_count",
  "bookmarks_count",
] as const;

type RecipeAggregateSortKey = (typeof recipeAggregateSortKeys)[number];

const isColumnSortKey = (key: string): key is RecipeColumnSortKey =>
  Object.hasOwn(recipeSortColumns, key);

const isAggregateSortKey = (key: string): key is RecipeAggregateSortKey =>
  (recipeAggregateSortKeys as readonly string[]).includes(key);

/**
 * `orderBy` comes from the dashboard URL, so unknown keys fall back to
 * `createdAt` instead of reaching the query.
 */
export const getRecipesOrderBy = (
  orderBy: string,
  orderDir: "asc" | "desc",
): SQL => {
  if (isAggregateSortKey(orderBy)) {
    const alias = sql.identifier(orderBy);
    return orderDir === "desc" ? sql`${alias} DESC` : sql`${alias} ASC`;
  }

  const column =
    recipeSortColumns[isColumnSortKey(orderBy) ? orderBy : "createdAt"];
  return orderDir === "desc" ? desc(column) : asc(column);
};
