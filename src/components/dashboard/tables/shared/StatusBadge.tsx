import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  isPublished: boolean;
}

export const StatusBadge = ({ isPublished }: StatusBadgeProps) => {
  return (
    <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs whitespace-nowrap">
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          isPublished ? "bg-success" : "bg-warning",
        )}
      />
      {isPublished ? "Published" : "Draft"}
    </span>
  );
};
