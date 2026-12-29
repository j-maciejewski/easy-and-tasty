"use client";

import { setUnits, useUnits } from "@/context";
import { cn } from "@/lib/utils";
import type { Units } from "@/utils";

const button =
  "text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 h-10 cursor-pointer rounded-lg px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px]";

export const UnitSwitch = ({
  className,
  onChange,
}: {
  className?: string;
  onChange?: (units: Units) => void;
}) => {
  const units = useUnits();
  const choose = (next: Units) => {
    setUnits(next);
    onChange?.(next);
  };

  // Coloured from <html data-units> rather than state, to be right before hydration
  return (
    <div
      role="group"
      aria-label="Units"
      className={cn("bg-muted flex items-center rounded-xl p-1", className)}
    >
      <button
        type="button"
        aria-pressed={units === "metric"}
        onClick={() => choose("metric")}
        className={cn(
          button,
          "not-in-data-[units=us]:bg-background not-in-data-[units=us]:text-foreground",
        )}
      >
        Metric
      </button>
      <button
        type="button"
        aria-pressed={units === "us"}
        onClick={() => choose("us")}
        className={cn(
          button,
          "in-data-[units=us]:bg-background in-data-[units=us]:text-foreground",
        )}
      >
        US
      </button>
    </div>
  );
};
