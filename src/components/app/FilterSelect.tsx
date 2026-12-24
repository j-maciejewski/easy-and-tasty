"use client";

import { ChevronDownIcon } from "lucide-react";
import { lazy, Suspense, useState, useTransition } from "react";

import { cn } from "@/lib/utils";

import { LoadFailed } from "./LoadFailed";

export interface FilterSelectProps {
  label: string;
  /** Shown before the chosen option */
  prefix?: string;
  value: string;
  text: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  className?: string;
}

// The menu (Radix Select and its positioning library) loads on intent. Until
// then a button that looks the same stands in for it.
const loadMenu = () => import("./FilterSelectMenu");
const preloadMenu = () => void loadMenu().catch(() => {});

const FilterSelectMenu = lazy(() =>
  loadMenu().then(
    (m) => ({ default: m.FilterSelectMenu }),
    () => ({ default: LoadFailed }),
  ),
);

export const FilterSelect = (props: FilterSelectProps) => {
  const [opened, setOpened] = useState(false);
  const [isPending, startTransition] = useTransition();
  const open = () => startTransition(() => setOpened(true));

  const button = (
    <button
      type="button"
      role="combobox"
      aria-label={props.label}
      aria-expanded={false}
      aria-haspopup="listbox"
      aria-busy={isPending}
      onPointerEnter={preloadMenu}
      onFocus={preloadMenu}
      onTouchStart={preloadMenu}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        open();
      }}
      // Same look as SelectTrigger in components/ui
      className={cn(
        "bg-muted focus-visible:border-ring focus-visible:ring-ring/50 dark:bg-input/30 dark:hover:bg-input/50 flex h-10 w-fit items-center justify-between gap-2 rounded-xl border border-transparent px-4 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px]",
        props.className,
      )}
    >
      {props.prefix && (
        <span className="text-muted-foreground">{props.prefix}</span>
      )}
      <span className="pointer-events-none line-clamp-1 flex items-center gap-2">
        {props.text}
      </span>
      <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 opacity-50" />
    </button>
  );

  return (
    <Suspense fallback={button}>
      {opened ? <FilterSelectMenu {...props} /> : button}
    </Suspense>
  );
};
