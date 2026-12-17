import Link from "next/link";

import { Meter, StatsCard } from "./StatsCard";
import { formatNumber } from "./utils";

export type BarListItem = {
  key: string | number;
  label: string;
  value: number;
  href?: string;
  detail?: string;
};

export const BarList = ({
  title,
  description,
  emptyText,
  items,
}: {
  title: string;
  description?: string;
  emptyText: string;
  items: BarListItem[];
}) => {
  const maxValue = Math.max(1, ...items.map((item) => item.value));

  return (
    <StatsCard
      title={title}
      description={description}
      emptyText={emptyText}
      isEmpty={items.length === 0}
    >
      <ol className="space-y-3">
        {items.map((item) => (
          <li key={item.key} className="space-y-1.5">
            <div className="flex items-baseline gap-2">
              {item.href ? (
                <Link
                  href={item.href}
                  className="min-w-0 flex-1 truncate underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
              )}
              <span className="text-muted-foreground shrink-0 font-mono text-xs tabular-nums">
                {item.detail ?? formatNumber(item.value)}
              </span>
            </div>
            <Meter share={item.value / maxValue} />
          </li>
        ))}
      </ol>
    </StatsCard>
  );
};
