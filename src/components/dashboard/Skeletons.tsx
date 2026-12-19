import { Skeleton } from "@/components/ui";
import { cn } from "@/lib/utils";

const range = (count: number) => Array.from({ length: count }, (_, i) => i);

export const FormSkeleton = ({
  fields = 3,
  className,
}: {
  fields?: number;
  className?: string;
}) => (
  <div
    role="status"
    aria-label="Loading"
    className={cn("space-y-4", className)}
  >
    {range(fields).map((i) => (
      <div key={i} className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-9 w-full" />
      </div>
    ))}
  </div>
);

export const ListSkeleton = ({
  rows = 4,
  className,
}: {
  rows?: number;
  className?: string;
}) => (
  <div
    role="status"
    aria-label="Loading"
    className={cn("divide-y rounded-lg border", className)}
  >
    {range(rows).map((i) => (
      <div key={i} className="flex items-center gap-3 p-3">
        <Skeleton className="size-5" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="ml-auto size-8" />
      </div>
    ))}
  </div>
);

export const TabsCardSkeleton = ({ tabs = 3 }: { tabs?: number }) => (
  <div role="status" aria-label="Loading" className="space-y-2">
    <div className="flex gap-1">
      {range(tabs).map((i) => (
        <Skeleton key={i} className="h-9 w-28" />
      ))}
    </div>
    <Skeleton className="h-96 rounded-xl" />
  </div>
);

export const EditorSkeleton = () => (
  <div role="status" aria-label="Loading" className="space-y-6">
    <Skeleton className="h-8 w-64" />
    <div className="grid items-start gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Skeleton className="h-56 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
      <div className="space-y-6">
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    </div>
  </div>
);
