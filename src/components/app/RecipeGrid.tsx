import { RecipeCard, type RecipeCardProps } from "@/components/app/RecipeCards";

import {
  recipeListGridClassName,
  recipeListGridSizes,
} from "./RecipeGridSkeleton";

/** Roughly the first row on desktop, where the images are the LCP candidates */
export const PRIORITY_CARDS = 3;
const STAGGER_MS = 50;
const MAX_STAGGER_STEPS = 8;

export const RecipeGrid = ({
  recipes,
  animateFrom,
}: {
  recipes: RecipeCardProps["recipe"][];
  /**
   * Cards from this index on fade in one after another, a page at a time.
   * Pass the first page's length so only infinite-scroll pages animate: the
   * first page stays still for LCP and for the shared-image morph back to it.
   */
  animateFrom?: number;
}) => (
  <div className={recipeListGridClassName}>
    {recipes.map((recipe, index) => {
      const animated = !!animateFrom && index >= animateFrom;
      const step = animated
        ? Math.min((index - animateFrom) % animateFrom, MAX_STAGGER_STEPS)
        : 0;
      return (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          priority={index < PRIORITY_CARDS}
          sizes={recipeListGridSizes}
          className={
            animated
              ? "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 fill-mode-backwards duration-500"
              : undefined
          }
          style={
            animated ? { animationDelay: `${step * STAGGER_MS}ms` } : undefined
          }
        />
      );
    })}
  </div>
);
