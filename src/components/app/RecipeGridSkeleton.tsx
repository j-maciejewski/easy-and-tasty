export const recipeListGridClassName =
  "grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-x-6 gap-y-10";

/** `sizes` for cards in that grid: 4 columns, then 3, 2 and 1 */
export const recipeListGridSizes =
  "(min-width: 1064px) 294px, (min-width: 800px) 33vw, (min-width: 536px) 50vw, calc(100vw - 2rem)";

interface RecipeGridSkeletonProps {
  /** Grid classes; defaults to the listing grid so the layout doesn't shift */
  className?: string;
  count?: number;
}

export const RecipeGridSkeleton = ({
  className = recipeListGridClassName,
  count = 6,
}: RecipeGridSkeletonProps) => (
  <div className={className} aria-busy="true">
    <span className="sr-only">Loading recipes</span>
    {Array.from({ length: count }, (_, i) => (
      <div key={i}>
        <div className="skeleton aspect-4/3 rounded-2xl" />
        <div className="skeleton mt-3.5 h-5 w-3/4 rounded-full" />
        <div className="skeleton mt-2.5 h-4 w-1/2 rounded-full" />
      </div>
    ))}
  </div>
);
