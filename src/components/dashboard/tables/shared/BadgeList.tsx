import {
  Badge,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";

const MAX_VISIBLE = 2;

const chipClassName =
  "text-secondary-foreground border-border rounded-md bg-transparent px-1.5 font-normal";

export const BadgeList = ({
  items,
}: {
  items: { id: React.Key; label: React.ReactNode }[];
}) => {
  const visible = items.slice(0, MAX_VISIBLE);
  const rest = items.slice(MAX_VISIBLE);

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
