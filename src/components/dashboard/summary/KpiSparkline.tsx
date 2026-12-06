"use client";

import { Area, AreaChart } from "recharts";

import { ChartContainer } from "@/components/ui/chart";

import { chartConfig, type Metric, type TrendPoint } from "./utils";

export const KpiSparkline = ({
  metric,
  trend,
}: {
  metric: Metric;
  trend: TrendPoint[];
}) => (
  <ChartContainer
    config={chartConfig}
    className="aspect-auto h-12 w-full"
    aria-hidden
  >
    <AreaChart data={trend} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
      <Area
        type="monotone"
        dataKey={metric}
        stroke={`var(--color-${metric})`}
        fill={`var(--color-${metric})`}
        fillOpacity={0.15}
        strokeWidth={1.5}
        isAnimationActive={false}
      />
    </AreaChart>
  </ChartContainer>
);
