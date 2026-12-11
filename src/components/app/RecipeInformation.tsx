import clsx from "clsx";
import { Star, Timer, Users } from "lucide-react";

import { getDifficultyIcon } from "@/utils/getDifficultyIcon";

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
        `${recipe.avgRating.toFixed(1)} / 5`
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
        "grid grid-cols-2 gap-y-5 border-y py-5 sm:grid-cols-4 sm:divide-x",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-1.5 sm:px-5 sm:first:pl-0"
        >
          <dt className="text-muted-foreground text-sm">{item.label}</dt>
          <dd className="flex min-h-7 items-center gap-2 font-mono text-base font-medium tabular-nums">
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
