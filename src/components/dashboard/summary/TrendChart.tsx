"use client";

import { useId } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import {
  chartConfig,
  formatDay,
  formatNumber,
  type Metric,
  type TrendPoint,
} from "./utils";

type TrendChartProps = {
  title: string;
  description: string;
  variant: "area" | "bar";
  metrics: Metric[];
  data: TrendPoint[];
  className?: string;
};

export const TrendChart = ({
  title,
  description,
  variant,
  metrics,
  data,
  className,
}: TrendChartProps) => {
  const fillId = useId().replace(/:/g, "");
  const chartData = data.map((entry) => ({
    ...entry,
    label: formatDay(entry.day),
  }));
  const peak = Math.max(
    0,
    ...data.map((entry) => {
      const values = metrics.map((metric) => entry[metric] ?? 0);
      return variant === "bar"
        ? values.reduce((sum, value) => sum + value, 0)
        : Math.max(...values);
    }),
  );
  const hasActivity = peak > 0;

  const axes = [
    <CartesianGrid key="grid" vertical={false} strokeDasharray="2 4" />,
    <XAxis
      key="x"
      dataKey="label"
      tickLine={false}
      axisLine={false}
      minTickGap={28}
    />,
    <YAxis
      key="y"
      allowDecimals={false}
      // with integer ticks the default 5 ticks stretch a peak of 1 to a 0–4 axis
      tickCount={Math.min(5, peak + 1)}
      tickLine={false}
      axisLine={false}
      width={40}
      tickFormatter={formatNumber}
    />,
    <ChartTooltip key="tooltip" content={<ChartTooltipContent />} />,
    ...(metrics.length > 1
      ? [<ChartLegend key="legend" content={<ChartLegendContent />} />]
      : []),
  ];

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {!hasActivity ? (
          <div className="text-muted-foreground flex h-72 items-center justify-center rounded-lg border border-dashed text-sm">
            No activity in the last 30 days
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-72 w-full [&_.recharts-cartesian-axis-tick_text]:font-mono [&_.recharts-cartesian-axis-tick_text]:text-[11px]"
          >
            {variant === "area" ? (
              <AreaChart data={chartData}>
                <defs>
                  {metrics.map((metric) => (
                    <linearGradient
                      key={metric}
                      id={`${fillId}-${metric}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor={`var(--color-${metric})`}
                        stopOpacity={0.18}
                      />
                      <stop
                        offset="100%"
                        stopColor={`var(--color-${metric})`}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  ))}
                </defs>
                {axes}
                {metrics.map((metric, idx) => (
                  <Area
                    key={metric}
                    type="monotone"
                    dataKey={metric}
                    stroke={`var(--color-${metric})`}
                    fill={idx === 0 ? `url(#${fillId}-${metric})` : "none"}
                    strokeWidth={idx === 0 ? 2 : 1.5}
                  />
                ))}
              </AreaChart>
            ) : (
              <BarChart data={chartData}>
                {axes}
                {metrics.map((metric, idx) => (
                  <Bar
                    key={metric}
                    dataKey={metric}
                    stackId="trend"
                    fill={`var(--color-${metric})`}
                    radius={idx === metrics.length - 1 ? [2, 2, 0, 0] : 0}
                    maxBarSize={12}
                  />
                ))}
              </BarChart>
            )}
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
};
