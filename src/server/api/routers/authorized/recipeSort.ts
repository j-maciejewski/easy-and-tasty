import { type SQL, sql } from "drizzle-orm";

import { direction, getSortColumn } from "@/server/api/helpers";
import { recipes } from "@/server/db/schema";

// Select aliases of the correlated subqueries in getRecipes, so they can only
// be ordered by name.
const alias = (name: string) => sql`${sql.identifier(name)}`;

const sortableColumns = {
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
  avg_rating: alias("avg_rating"),
  ratings_count: alias("ratings_count"),
  comments_count: alias("comments_count"),
  bookmarks_count: alias("bookmarks_count"),
};

export const getRecipesOrderBy = (
  orderBy: string,
  orderDir: "asc" | "desc",
): SQL => direction(getSortColumn(sortableColumns, orderBy), orderDir);
