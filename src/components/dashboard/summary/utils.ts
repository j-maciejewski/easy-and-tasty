import type { ChartConfig } from "@/components/ui/chart";

export type Metric = "views" | "engaged" | "comments" | "bookmarks";

export type WindowCounts = {
  last24h: number;
  last7d: number;
  last30d: number;
  prev30d: number;
};

export type TrendPoint = { day: string } & Partial<Record<Metric, number>>;

const accent = { light: "oklch(0.56 0.17 35)", dark: "oklch(0.68 0.15 38)" };

// One accent per chart: the metric that leads gets the tomato, the one it is
// compared with sits in the neutral ramp
export const chartConfig = {
  views: { label: "Views", theme: accent },
  engaged: {
    label: "Engaged",
    theme: { light: "oklch(0.42 0.008 60)", dark: "oklch(0.82 0.004 70)" },
  },
  comments: { label: "Comments", theme: accent },
  bookmarks: {
    label: "Bookmarks",
    theme: { light: "oklch(0.74 0.006 65)", dark: "oklch(0.5 0.005 65)" },
  },
} satisfies ChartConfig;

const standardFormat = new Intl.NumberFormat(undefined);
const compactFormat = new Intl.NumberFormat(undefined, {
  notation: "compact",
  maximumFractionDigits: 1,
});
const percentFormat = new Intl.NumberFormat(undefined, {
  style: "percent",
  maximumFractionDigits: 0,
});

export const formatNumber = (value: number) =>
  value >= 10_000 ? compactFormat.format(value) : standardFormat.format(value);

export const formatPercent = (value: number) => percentFormat.format(value);

export const formatDay = (dayKey: string) => {
  const [year = 1970, month = 1, day = 1] = dayKey.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
};

export const formatDateTime = (value: Date | string) =>
  new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
