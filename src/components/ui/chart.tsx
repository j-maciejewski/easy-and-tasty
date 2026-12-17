// @ts-nocheck
"use client";

import * as React from "react";
import * as RechartsPrimitive from "recharts";

import { cn } from "@/lib/utils";

const THEMES = { light: "", dark: ".dark" } as const;

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode;
    theme: Record<keyof typeof THEMES, string>;
  };
};

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }

  return context;
}

function ChartContainer({
  className,
  children,
  config,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig;
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"];
}) {
  const chartId = `chart-${React.useId().replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        className={cn(
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border flex aspect-video justify-center text-xs [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-sector]:outline-none [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-none",
          className,
        )}
        {...props}
      >
        <style
          // biome-ignore lint/security/noDangerouslySetInnerHtml: chart color CSS is generated from config
          dangerouslySetInnerHTML={{
            __html: Object.entries(THEMES)
              .map(
                ([theme, prefix]) =>
                  `${prefix} [data-chart=${chartId}] {\n${Object.entries(config)
                    .map(([key, { theme: colors }]) =>
                      colors[theme]
                        ? `  --color-${key}: ${colors[theme]};`
                        : "",
                    )
                    .join("\n")}\n}`,
              )
              .join("\n"),
          }}
        />
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

const ChartTooltip = RechartsPrimitive.Tooltip;
const ChartLegend = RechartsPrimitive.Legend;

type PayloadItem = {
  dataKey?: string;
  name?: string;
  value?: number;
  color?: string;
  type?: string;
  payload: { fill?: string };
};

// Recharts injects these props into `content` elements
function ChartTooltipContent({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: PayloadItem[];
  label?: string | number;
}) {
  const { config } = useChart();

  if (!active || !payload?.length) {
    return null;
  }

  const labelText =
    typeof label === "string"
      ? config[label]?.label || label
      : getItemConfig(
          config,
          payload[0],
          payload[0].dataKey || payload[0].name || "value",
        )?.label;

  return (
    <div className="border-border/50 bg-background grid min-w-32 items-start gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl">
      {labelText && <div className="font-medium">{labelText}</div>}
      <div className="grid gap-1.5">
        {payload
          .filter((item) => item.type !== "none")
          .map((item) => {
            const itemConfig = getItemConfig(
              config,
              item,
              item.name || item.dataKey || "value",
            );
            const indicatorColor = item.payload.fill || item.color;

            return (
              <div
                key={item.dataKey}
                className="flex w-full flex-wrap items-center gap-2"
              >
                <div
                  className="h-2.5 w-2.5 shrink-0 rounded-xs border-[--color-border] bg-[--color-bg]"
                  style={{
                    "--color-bg": indicatorColor,
                    "--color-border": indicatorColor,
                  }}
                />
                <div className="flex flex-1 items-center justify-between leading-none">
                  <div className="grid gap-1.5">
                    <span className="text-muted-foreground">
                      {itemConfig?.label || item.name}
                    </span>
                  </div>
                  {item.value && (
                    <span className="text-foreground font-mono font-medium tabular-nums">
                      {item.value.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

function ChartLegendContent({
  payload,
  verticalAlign = "bottom",
}: {
  payload?: PayloadItem[];
  verticalAlign?: string;
}) {
  const { config } = useChart();

  if (!payload?.length) {
    return null;
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4",
        verticalAlign === "top" ? "pb-3" : "pt-3",
      )}
    >
      {payload
        .filter((item) => item.type !== "none")
        .map((item) => (
          <div key={item.value} className="flex items-center gap-1.5">
            <div
              className="h-2 w-2 shrink-0 rounded-xs"
              style={{ backgroundColor: item.color }}
            />
            {getItemConfig(config, item, item.dataKey || "value")?.label}
          </div>
        ))}
    </div>
  );
}

// Series names can be indirected through the item or its row payload
function getItemConfig(config: ChartConfig, item, key: string) {
  const alias =
    [item, item.payload].find((source) => typeof source?.[key] === "string")?.[
      key
    ] ?? key;
  return config[alias] ?? config[key];
}

export {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
};
