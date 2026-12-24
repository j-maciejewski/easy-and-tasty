import clsx from "clsx";
import { Star, Timer, Users, Wallet } from "lucide-react";

import { formatRecipeTime, getDifficultyIcon } from "@/utils";

interface RecipeInformationProps {
  recipe: Pick<
    Recipe,
    "budget" | "difficulty" | "servings" | "time" | "prepTime" | "cookTime"
  > &
    RecipeRatingOptions;
  className?: string;
}

const unbroken = (minutes: number) =>
  formatRecipeTime(minutes).replaceAll(" ", "\u00a0");

export const RecipeInformation = ({
  className,
  recipe,
}: RecipeInformationProps) => {
  const isRated = recipe.ratingsCount > 0 && recipe.avgRating > 0;

  const items = [
    {
      label: "Time",
      icon: <Timer className="size-4" strokeWidth={1.75} aria-hidden />,
      value: formatRecipeTime(recipe.time),
      detail:
        recipe.prepTime !== null && recipe.cookTime !== null
          ? // Non-breaking spaces, so a narrow column wraps between the two
            `${unbroken(recipe.prepTime)}\u00a0prep, ${recipe.cookTime ? `${unbroken(recipe.cookTime)}\u00a0cooking` : "no\u00a0cooking"}`
          : null,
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
    ...(recipe.budget
      ? [
          {
            label: "Budget",
            icon: <Wallet className="size-4" strokeWidth={1.75} aria-hidden />,
            value: (
              <span>
                <span className="capitalize">{recipe.budget}</span>
                {/* Phones hide the labels, and difficulty can be "Medium" too */}
                {recipe.budget === "medium" && (
                  <span className="sm:hidden"> cost</span>
                )}
              </span>
            ),
          },
        ]
      : []),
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
        "flex flex-wrap justify-between gap-x-4 gap-y-1 border-b py-3 sm:grid sm:auto-cols-[minmax(min-content,1fr)] sm:grid-flow-col sm:divide-x sm:border-t sm:py-5",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          // Phones: the detail gets its own line below all items
          className="flex flex-col gap-1.5 max-sm:contents sm:px-4 sm:first:pl-0"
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
          {item.detail && (
            <dd className="text-muted-foreground text-sm tabular-nums max-sm:order-last max-sm:basis-full">
              {item.detail}
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
};
