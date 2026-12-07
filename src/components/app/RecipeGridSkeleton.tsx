export const recipeListGridClassName =
  "grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-x-6 gap-y-10";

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
        <div className="bg-muted aspect-4/3 animate-pulse rounded-2xl" />
        <div className="bg-muted mt-3.5 h-5 w-3/4 animate-pulse rounded-full" />
        <div className="bg-muted mt-2.5 h-4 w-1/2 animate-pulse rounded-full" />
      </div>
    ))}
  </div>
);
