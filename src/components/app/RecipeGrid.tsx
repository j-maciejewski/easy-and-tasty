import { RecipeCard, type RecipeCardProps } from "@/components/app/RecipeCards";

import { recipeListGridClassName } from "./RecipeGridSkeleton";

/** Roughly the first row on desktop, where the images are the LCP candidates */
const PRIORITY_CARDS = 3;

export const RecipeGrid = ({
  recipes,
}: {
  recipes: RecipeCardProps["recipe"][];
}) => (
  <div className={recipeListGridClassName}>
    {recipes.map((recipe, index) => (
      <RecipeCard
        key={recipe.id}
        recipe={recipe}
        priority={index < PRIORITY_CARDS}
      />
    ))}
  </div>
);
