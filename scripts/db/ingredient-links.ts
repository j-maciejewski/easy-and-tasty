import { RECIPES } from "drizzle/seed/data";
import { MORE_RECIPES } from "drizzle/seed/recipes";

import { matchRecipeIngredients } from "@/utils/matchRecipeIngredients";

// Prints a data migration that links the seed's recipes to their ingredients:
// bun db:generate --custom --name <name>, then redirect this into the new file.
const rows = [...RECIPES, ...MORE_RECIPES].map((recipe) => {
  const links = matchRecipeIngredients(recipe);
  const slugs = (main: boolean) =>
    links
      .filter((link) => link.main === main)
      .map(({ ingredient }) => ingredient)
      .join(",");
  return `  ('${recipe.slug}', '{${slugs(true)}}', '{${slugs(false)}}')`;
});

console.log(`WITH links AS (
  SELECT r."id" AS recipe_id, v.main::text[] AS main, v.other::text[] AS other
  FROM (VALUES
${rows.join(",\n")}
  ) AS v(slug, main, other)
  INNER JOIN "easy-and-tasty_recipe" r ON r."slug" = v.slug
)
INSERT INTO "easy-and-tasty_recipe_ingredient" ("recipe_id", "ingredient", "main")
SELECT recipe_id, unnest(main), true FROM links
UNION ALL
SELECT recipe_id, unnest(other), false FROM links
ON CONFLICT ("recipe_id", "ingredient") DO UPDATE SET "main" = excluded."main";`);
