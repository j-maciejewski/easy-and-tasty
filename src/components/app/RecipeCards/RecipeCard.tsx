import { Users } from "lucide-react";
import Link from "next/link";

import { cn, getImageTransitionName } from "@/lib/utils";
import { getDifficultyIcon } from "@/utils";

import { RetryImage } from "../RetryImage";
import { SharedImage } from "../SharedImage";
import { RecipeMeta } from "./RecipeMeta";

export interface RecipeCardProps {
  recipe: Omit<
    Recipe,
    | "content"
    | "diets"
    | "budget"
    | "prepTime"
    | "cookTime"
    | "createdAt"
    | "updatedAt"
    | "publishedAt"
  > &
    RecipeRatingOptions;
  /** Load the image eagerly at high priority, for cards likely above the fold */
  priority?: boolean;
  /** Rendered image width; defaults to a 3-column grid at full page width */
  sizes?: string;
  className?: string;
  style?: React.CSSProperties;
}
const chip =
  "bg-background/85 text-foreground flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium shadow-sm backdrop-blur-sm [&_svg]:size-3.5";

export const RecipeCard = ({
  recipe,
  priority = false,
  sizes = "(min-width: 1024px) 400px, (min-width: 640px) 50vw, calc(100vw - 2rem)",
  className,
  style,
}: RecipeCardProps) => (
  <Link
    data-shared-image-scope
    href={`/recipe/${recipe.slug}`}
    className={cn("group block rounded-2xl outline-offset-4", className)}
    style={style}
  >
    <SharedImage name={getImageTransitionName(`recipe/${recipe.slug}`)}>
      <div className="bg-muted relative aspect-4/3 overflow-hidden rounded-2xl">
        <RetryImage
          src={recipe.image}
          width={480}
          sizes={sizes}
          height={360}
          alt={recipe.title}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className="size-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
        />
        <div className="pointer-events-none absolute bottom-3 left-3 flex gap-1.5 opacity-0 transition-[opacity,translate] duration-300 group-hover:opacity-100 group-hover:delay-300 group-focus-visible:opacity-100 group-focus-visible:delay-300 motion-safe:translate-y-1 motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0">
          <span className={chip}>
            {getDifficultyIcon(recipe.difficulty)}
            <span className="capitalize">{recipe.difficulty}</span>
          </span>
          <span className={chip}>
            <Users className="size-3.5" strokeWidth={1.75} aria-hidden />
            {recipe.servings} {recipe.servings === 1 ? "serving" : "servings"}
          </span>
        </div>
      </div>
    </SharedImage>
    <h3 className="font-display decoration-primary mt-3 line-clamp-2 text-xl leading-snug font-semibold decoration-2 underline-offset-4 group-hover:underline">
      {recipe.title}
    </h3>
    <RecipeMeta recipe={recipe} className="mt-1.5" />
  </Link>
);
