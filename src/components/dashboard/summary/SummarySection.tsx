"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { KpiTile, StatCard } from "./KpiTile";
import { TrendChart } from "./LazyTrendChart";
import {
  formatNumber,
  type Metric,
  type TrendPoint,
  type WindowCounts,
} from "./utils";

type SummarySectionProps = {
  noun: string;
  content: { total: number; published: number; drafts: number };
  totals: Partial<Record<Metric, WindowCounts>>;
  trend: TrendPoint[];
  engagementMetrics: Metric[];
  children: ReactNode;
};

// One column for the content counts plus one per metric
const kpiGridCols: Record<number, string> = {
  2: "lg:grid-cols-3",
  3: "lg:grid-cols-4",
};

export const SummarySection = ({
  noun,
  content,
  totals,
  trend,
  engagementMetrics,
  children,
}: SummarySectionProps) => {
  const kpis = (["views", ...engagementMetrics] as Metric[]).flatMap(
    (metric) => {
      const counts = totals[metric];
      return counts ? [{ metric, counts }] : [];
    },
  );
  const label = noun.charAt(0).toUpperCase() + noun.slice(1);

  return (
    <div className="space-y-4">
      <div
        className={cn("grid gap-4 sm:grid-cols-2", kpiGridCols[kpis.length])}
      >
        <StatCard
          label={label}
          period="all time"
          value={content.total}
          change={
            <span className="text-muted-foreground">
              <span className="text-foreground tabular-nums">
                {formatNumber(content.published)}
              </span>{" "}
              published
            </span>
          }
          meta={`${formatNumber(content.drafts)} ${content.drafts === 1 ? "draft" : "drafts"}`}
        />
        {kpis.map(({ metric, counts }) => (
          <KpiTile key={metric} metric={metric} counts={counts} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <TrendChart
          className="lg:col-span-3"
          title="Views"
          description="Daily views over the last 30 days"
          variant="area"
          metrics={["views"]}
          data={trend}
        />
        <TrendChart
          className="lg:col-span-2"
          title="Engagement"
          description={`Daily ${engagementMetrics.join(" and ")}`}
          variant="bar"
          metrics={engagementMetrics}
          data={trend}
        />
      </div>

      <div
        className={cn(
          "grid gap-4",
          engagementMetrics.length > 1 ? "lg:grid-cols-3" : "lg:grid-cols-2",
        )}
      >
        {children}
      </div>
    </div>
  );
};
