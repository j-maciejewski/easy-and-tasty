import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  isPublished: boolean;
}

export const StatusBadge = ({ isPublished }: StatusBadgeProps) => {
  return (
    <span
      className={cn(
        "font-medium whitespace-nowrap",
        isPublished ? "text-success" : "text-muted-foreground",
      )}
    >
      {isPublished ? "Published" : "Draft"}
    </span>
  );
};
