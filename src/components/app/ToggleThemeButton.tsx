"use client";

import clsx from "clsx";
import { Monitor, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui";
import { useTheme } from "@/context";
import { useIsClient } from "@/hooks";

const NEXT = { system: "light", light: "dark", dark: "system" } as const;
const ICONS = { system: Monitor, light: Sun, dark: Moon };

export function ToggleThemeButton({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const isClient = useIsClient();

  // The stored theme is unknown on the server; keep the slot so the header doesn't shift
  if (!isClient) return <div className={clsx("size-8 shrink-0", className)} />;

  const Icon = ICONS[theme];
  const label = `Theme: ${theme}. Switch to ${NEXT[theme]}`;

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={() => setTheme(NEXT[theme])}
      className={clsx("text-muted-foreground hover:text-foreground", className)}
      aria-label={label}
      title={label}
    >
      <Icon />
    </Button>
  );
}
