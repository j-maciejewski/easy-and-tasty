import clsx from "clsx";
import { Star, Timer, Users } from "lucide-react";

import { getDifficultyIcon } from "@/utils";

interface RecipeInformationProps {
  recipe: Pick<Recipe, "difficulty" | "servings" | "time"> &
    RecipeRatingOptions;
  className?: string;
}

export const RecipeInformation = ({
  className,
  recipe,
}: RecipeInformationProps) => {
  const isRated = recipe.ratingsCount > 0 && recipe.avgRating > 0;

  const items = [
    {
      label: "Time",
      icon: <Timer className="size-4" strokeWidth={1.75} aria-hidden />,
      value: `${recipe.time} min`,
    },
    {
      label: "Serves",
      icon: <Users className="size-4" strokeWidth={1.75} aria-hidden />,
      value: recipe.servings,
    },
    {
      label: "Difficulty",
      icon: getDifficultyIcon(recipe.difficulty),
      value: <span className="capitalize">{recipe.difficulty}</span>,
    },
    {
      label: isRated
        ? `${recipe.ratingsCount} ${recipe.ratingsCount === 1 ? "rating" : "ratings"}`
        : "Rating",
      icon: isRated ? (
        <Star
          className="fill-saffron text-saffron size-4 stroke-0"
          aria-hidden
        />
      ) : null,
      value: isRated ? (
        <span>
          {recipe.avgRating.toFixed(1)}
          <span className="max-sm:sr-only"> / 5</span>
          <span
            aria-hidden
            className="text-muted-foreground font-normal sm:hidden"
          >
            {" "}
            ({recipe.ratingsCount})
          </span>
        </span>
      ) : (
        <span className="text-muted-foreground font-sans font-normal">
          Not rated yet
        </span>
      ),
    },
  ];

  return (
    <dl
      className={clsx(
        "flex flex-wrap justify-between gap-x-4 gap-y-1 border-b py-3 sm:grid sm:grid-cols-4 sm:divide-x sm:border-t sm:py-5",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-1.5 sm:px-5 sm:first:pl-0"
        >
          <dt className="text-muted-foreground text-sm max-sm:sr-only">
            {item.label}
          </dt>
          <dd className="flex min-h-7 items-center gap-2 text-base font-semibold tabular-nums">
            {item.icon && (
              <span className="text-muted-foreground flex">{item.icon}</span>
            )}
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
};
