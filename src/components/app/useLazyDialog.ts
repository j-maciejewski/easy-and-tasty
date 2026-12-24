import { useRef, useState } from "react";

import { preloadOnIntent } from "./preloadOnIntent";

/**
 * A dialog whose code is fetched on intent. Render it once `hasOpened`; it then
 * stays mounted, so it keeps its state and can animate out.
 */
export const useLazyDialog = (load: () => Promise<unknown>) => {
  // Undefined until the first opening
  const [open, setOpen] = useState<boolean>();
  const triggerRef = useRef<HTMLButtonElement>(null);

  return {
    hasOpened: open !== undefined,
    openDialog: () => setOpen(true),
    triggerProps: {
      ref: triggerRef,
      "aria-haspopup": "dialog" as const,
      ...preloadOnIntent(load),
    },
    dialogProps: {
      open: !!open,
      onOpenChange: setOpen,
      returnFocus: () => triggerRef.current?.focus(),
    } satisfies LazyDialogProps,
  };
};

export interface LazyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Radix only restores focus to its own trigger, so the caller does it */
  returnFocus: () => void;
}
