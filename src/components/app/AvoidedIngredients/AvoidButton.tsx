"use client";

import { type ReactNode, useState, useTransition } from "react";

import { cn } from "@/lib/utils";

import { LazyAvoidPicker, preloadAvoidPicker } from "./LazyAvoidPicker";

interface AvoidButtonProps {
  children: ReactNode;
  className?: string;
}

/** Opens the list of ingredients the reader doesn't eat */
export const AvoidButton = ({ children, className }: AvoidButtonProps) => {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  return (
    <>
      <button
        type="button"
        onPointerEnter={preloadAvoidPicker}
        onFocus={preloadAvoidPicker}
        onTouchStart={preloadAvoidPicker}
        onClick={() => startTransition(() => setOpen(true))}
        aria-busy={isPending}
        aria-haspopup="dialog"
        className={cn(
          "text-primary focus-visible:ring-ring/50 cursor-pointer rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-[3px]",
          className,
        )}
      >
        {children}
      </button>
      {open && <LazyAvoidPicker onClose={() => setOpen(false)} />}
    </>
  );
};
