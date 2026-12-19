"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { parseChecks, serializeChecks } from "./savedChecks";

const getBoxes = (root: HTMLElement | null) => [
  ...(root?.querySelectorAll<HTMLInputElement>("input[type=checkbox]") ?? []),
];

interface IngredientChecklistProps {
  storageKey: string;
  /** Changes whenever the ingredient list does, invalidating saved ticks */
  version: string;
  children: ReactNode;
}

/**
 * Remembers which of the server-rendered ingredient checkboxes are ticked, so
 * a reload or a locked phone mid-shop doesn't clear them.
 */
export const IngredientChecklist = ({
  storageKey,
  version,
  children,
}: IngredientChecklistProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let checked: number[] | null = null;
    try {
      const raw = localStorage.getItem(storageKey);
      checked = parseChecks(raw, version);
      if (raw && !checked) localStorage.removeItem(storageKey);
    } catch {
      return;
    }
    const boxes = getBoxes(ref.current);
    for (const index of checked ?? []) {
      if (boxes[index]) boxes[index].checked = true;
    }
  }, [storageKey, version]);

  const save = () => {
    const checked = getBoxes(ref.current).flatMap((box, index) =>
      box.checked ? [index] : [],
    );
    try {
      if (checked.length === 0) localStorage.removeItem(storageKey);
      else localStorage.setItem(storageKey, serializeChecks(version, checked));
    } catch {
      // Storage can be full or blocked; the ticks still work for this visit
    }
  };

  return (
    <div ref={ref} onChange={save} className="contents">
      {children}
    </div>
  );
};
