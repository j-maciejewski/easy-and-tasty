import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export const SummarySkeleton = ({ columns = 3 }: { columns?: 2 | 3 }) => {
  const gridCols = columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <div className="space-y-4">
      <div
        className={cn(
          "grid gap-4 sm:grid-cols-2",
          columns === 3 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        {Array.from({ length: columns + 1 }, (_, idx) => (
          <Skeleton key={idx} className="h-38 rounded-xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <Skeleton className="h-96 rounded-xl lg:col-span-3" />
        <Skeleton className="h-96 rounded-xl lg:col-span-2" />
      </div>
      <div className={cn("grid gap-4", gridCols)}>
        {Array.from({ length: columns }, (_, idx) => (
          <Skeleton key={idx} className="h-80 rounded-xl" />
        ))}
      </div>
    </div>
  );
};
