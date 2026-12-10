import { getAlsoViewedRecipes } from "@/lib/data";

import { RecipesList } from "./RecipesList";

interface AlsoViewedRecipesProps {
  recipeId: number;
  slug: string;
  className?: string;
}

export const AlsoViewedRecipes = async ({
  recipeId,
  slug,
  className,
}: AlsoViewedRecipesProps) => {
  const recipes = await getAlsoViewedRecipes(recipeId, slug);

  if (!recipes.length) return null;

  return (
    <RecipesList
      heading="People also viewed"
      recipes={recipes}
      className={className}
    />
  );
};
