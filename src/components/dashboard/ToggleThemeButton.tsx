"use client";

import clsx from "clsx";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/ThemeProvider";
import { useIsClient } from "@/hooks/useIsClient";

export function ToggleThemeButton({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useIsClient();

  if (!isClient) return null;

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      className={clsx("text-muted-foreground hover:text-foreground", className)}
    >
      {resolvedTheme === "dark" ? <Moon /> : <Sun />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
