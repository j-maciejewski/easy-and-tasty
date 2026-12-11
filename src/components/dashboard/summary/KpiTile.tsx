import { ArrowDown, ArrowUp } from "lucide-react";
import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import {
  chartConfig,
  formatNumber,
  formatPercent,
  type Metric,
  type WindowCounts,
} from "./utils";

const Delta = ({
  current,
  previous,
}: {
  current: number;
  previous: number;
}) => {
  if (previous === 0) {
    return (
      <span className="text-muted-foreground">
        {current > 0 ? "New this period" : "No change"}
      </span>
    );
  }

  const change = (current - previous) / previous;
  const Icon = change >= 0 ? ArrowUp : ArrowDown;

  return (
    <span className="inline-flex items-center gap-1">
      <span
        className={cn(
          "inline-flex items-center gap-0.5 font-medium tabular-nums",
          change > 0 && "text-success",
          change < 0 && "text-destructive",
          change === 0 && "text-muted-foreground",
        )}
      >
        {change !== 0 && <Icon className="size-3.5" aria-hidden />}
        {formatPercent(Math.abs(change))}
      </span>
      <span className="text-muted-foreground">vs previous 30 days</span>
    </span>
  );
};

export const StatCard = ({
  label,
  period,
  value,
  change,
  meta,
}: {
  label: string;
  period: string;
  value: number;
  change: ReactNode;
  meta: ReactNode;
}) => (
  <Card className="gap-0 px-5 py-5">
    <p className="text-muted-foreground text-sm">
      <span className="text-foreground">{label}</span> · {period}
    </p>
    <p className="mt-3 text-3xl font-medium tabular-nums">
      {formatNumber(value)}
    </p>
    <p className="mt-1 text-sm">{change}</p>
    <p className="text-muted-foreground mt-4 border-t pt-3 font-mono text-xs tabular-nums">
      {meta}
    </p>
  </Card>
);

export const KpiTile = ({
  metric,
  counts,
}: {
  metric: Metric;
  counts: WindowCounts;
}) => (
  <StatCard
    label={chartConfig[metric].label}
    period="30 days"
    value={counts.last30d}
    change={<Delta current={counts.last30d} previous={counts.prev30d} />}
    meta={
      <>
        24h {formatNumber(counts.last24h)} · 7d {formatNumber(counts.last7d)}
      </>
    }
  />
);
