import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface BadgeListProps {
  items: { id: React.Key; label: React.ReactNode }[];
  max?: number;
}

const chipClassName =
  "text-secondary-foreground border-border rounded-md bg-transparent px-1.5 font-normal";

export const BadgeList = ({ items, max = 2 }: BadgeListProps) => {
  const visible = items.slice(0, max);
  const rest = items.slice(max);

  return (
    <div className="inline-flex items-center gap-1">
      {visible.map(({ id, label }) => (
        <Badge key={id} variant="outline" className={chipClassName}>
          {label}
        </Badge>
      ))}
      {rest.length > 0 && (
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge
              variant="outline"
              tabIndex={0}
              className="text-muted-foreground cursor-default rounded-md font-mono font-normal"
              aria-label={`${rest.length} more`}
            >
              +{rest.length}
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            <ul>
              {rest.map(({ id, label }) => (
                <li key={id}>{label}</li>
              ))}
            </ul>
          </TooltipContent>
        </Tooltip>
      )}
    </div>
  );
};
