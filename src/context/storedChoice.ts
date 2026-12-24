import { useSyncExternalStore } from "react";

/**
 * A reader's choice, kept in localStorage and on `<html data-…>`. The attribute
 * is the source of truth, so a choice lasts the visit even when storage is
 * blocked, and CSS can show it before React runs.
 */
export const createStoredChoice = (attribute: string, storageKey: string) => {
  const listeners = new Set<() => void>();

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  };

  const apply = (value: string | null) => {
    const { dataset } = document.documentElement;
    if (value) dataset[attribute] = value;
    else delete dataset[attribute];
    for (const listener of listeners) listener();
  };

  return {
    /** Changes the page only */
    apply,
    save: (value: string | null) => {
      apply(value);
      try {
        if (value) localStorage.setItem(storageKey, value);
        else localStorage.removeItem(storageKey);
      } catch {}
    },
    /** Empty during hydration */
    useValue: () =>
      useSyncExternalStore(
        subscribe,
        () => document.documentElement.dataset[attribute] ?? "",
        () => "",
      ),
  };
};
