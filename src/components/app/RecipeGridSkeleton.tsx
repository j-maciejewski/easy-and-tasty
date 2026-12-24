import { recipeListGridClassName } from "./cardGrid";

interface RecipeGridSkeletonProps {
  /** Grid classes; defaults to the listing grid so the layout doesn't shift */
  className?: string;
}

export const RecipeGridSkeleton = ({
  className = recipeListGridClassName,
}: RecipeGridSkeletonProps) => (
  <div className={className} aria-busy="true">
    <span className="sr-only">Loading recipes</span>
    {Array.from({ length: 6 }, (_, i) => (
      <div key={i}>
        <div className="skeleton aspect-4/3 rounded-2xl" />
        <div className="skeleton mt-3.5 h-5 w-3/4 rounded-full" />
        <div className="skeleton mt-2.5 h-4 w-1/2 rounded-full" />
      </div>
    ))}
  </div>
);
