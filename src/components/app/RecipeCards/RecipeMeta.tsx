import clsx from "clsx";
import { Star, Timer } from "lucide-react";

import { formatRecipeTime } from "@/utils";

interface RecipeMetaProps {
  recipe: Pick<Recipe, "time"> & RecipeRatingOptions;
  className?: string;
}

export const RecipeMeta = ({ recipe, className }: RecipeMetaProps) => {
  const isRated = recipe.ratingsCount > 0 && recipe.avgRating > 0;

  return (
    <div
      className={clsx(
        "text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1 text-sm tabular-nums",
        className,
      )}
    >
      <span className="flex items-center gap-1.5 whitespace-nowrap">
        <Timer className="size-3.5" strokeWidth={1.75} aria-hidden />
        {formatRecipeTime(recipe.time)}
      </span>
      {isRated && (
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <Star
            className="fill-saffron text-saffron size-3.5 stroke-0"
            aria-hidden
          />
          <span>
            {recipe.avgRating.toFixed(1)}
            <span className="sr-only"> out of 5 from</span> (
            {recipe.ratingsCount}
            <span className="sr-only">
              {recipe.ratingsCount === 1 ? " rating" : " ratings"}
            </span>
            )
          </span>
        </span>
      )}
    </div>
  );
};
