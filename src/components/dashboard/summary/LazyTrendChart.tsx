"use client";

import { type ComponentProps, lazy, Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

import type { TrendChart as TrendChartImpl } from "./TrendChart";

// recharts is the largest dependency in the dashboard, so it is split into its
// own chunk and only fetched once a chart renders
const LazyTrendChart = lazy(() =>
  import("./TrendChart").then((m) => ({ default: m.TrendChart })),
);

export const TrendChart = (props: ComponentProps<typeof TrendChartImpl>) => (
  <Suspense
    fallback={<Skeleton className={cn("h-96 rounded-xl", props.className)} />}
  >
    <LazyTrendChart {...props} />
  </Suspense>
);
