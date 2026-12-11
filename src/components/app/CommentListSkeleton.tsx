import { Skeleton } from "@/components/ui/skeleton";

export const CommentListSkeleton = () => (
  <div className="space-y-4" role="status" aria-label="Loading comments">
    {[0, 1].map((i) => (
      <div key={i} className="bg-card rounded-2xl p-4">
        <Skeleton className="mb-2 h-4 w-32" />
        <Skeleton className="mb-3 h-3 w-40" />
        <Skeleton className="h-4 w-full" />
      </div>
    ))}
  </div>
);
