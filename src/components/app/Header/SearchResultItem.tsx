import clsx from "clsx";
import { ChefHat, Timer } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { formatRecipeTime } from "@/utils";

import { RetryImage } from "../RetryImage";

// Wraps the first case-insensitive match of the query so readers can see why
// a recipe showed up.
const highlightMatch = (text: string, query: string): ReactNode => {
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (!query || index === -1) return text;

  return (
    <>
      {text.slice(0, index)}
      <mark className="text-primary bg-transparent font-semibold">
        {text.slice(index, index + query.length)}
      </mark>
      {text.slice(index + query.length)}
    </>
  );
};

interface SearchResultItemProps {
  recipe: Pick<Recipe, "slug" | "title" | "image" | "time" | "difficulty">;
  query: string;
  compact?: boolean;
  onClick?: () => void;
}

export const SearchResultItem = ({
  recipe,
  query,
  compact,
  onClick,
}: SearchResultItemProps) => (
  <Link
    href={`/recipe/${recipe.slug}`}
    onClick={onClick}
    className={clsx(
      "hover:bg-muted active:bg-muted focus-visible:bg-muted focus-visible:ring-ring/50 flex items-center gap-3 outline-none focus-visible:ring-[3px]",
      compact ? "rounded-xl p-1.5" : "rounded-2xl px-2 py-2",
    )}
  >
    <RetryImage
      src={recipe.image}
      alt=""
      width={64}
      height={64}
      className={clsx(
        "bg-muted shrink-0 object-cover",
        compact ? "size-11 rounded-lg" : "size-14 rounded-xl",
      )}
    />
    <div className="min-w-0 grow">
      <p
        className={clsx(
          "line-clamp-2 leading-snug font-medium",
          compact ? "text-sm" : "text-base",
        )}
      >
        {highlightMatch(recipe.title, query)}
      </p>
      <p
        className={clsx(
          "text-muted-foreground mt-0.5 flex items-center gap-3",
          compact ? "text-xs" : "text-sm",
        )}
      >
        <span className="flex items-center gap-1">
          <Timer className="size-3.5" aria-hidden />
          {formatRecipeTime(recipe.time)}
        </span>
        <span className="flex items-center gap-1 capitalize">
          <ChefHat className="size-3.5" aria-hidden />
          {recipe.difficulty}
        </span>
      </p>
    </div>
  </Link>
);
