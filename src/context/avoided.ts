"use client";

import { AVOIDED_STORAGE_KEY } from "./avoidedScript";
import { createStoredChoice } from "./storedChoice";

/** Names by slug, so showing them doesn't need the ingredient catalogue */
export type AvoidedIngredients = Record<string, string>;

const store = createStoredChoice("avoided", AVOIDED_STORAGE_KEY);

// Another tab with an old list would otherwise overwrite this one's
if (typeof window !== "undefined") {
  window.addEventListener("storage", ({ key, newValue }) => {
    if (key === AVOIDED_STORAGE_KEY) store.apply(newValue);
  });
}

export const setAvoidedIngredients = (avoided: AvoidedIngredients) =>
  store.save(Object.keys(avoided).length ? JSON.stringify(avoided) : null);

/**
 * What the reader doesn't eat. Empty during hydration, so a list rendered on
 * the server must stay hidden under `<html data-avoided>` until this is filled.
 */
export const useAvoidedIngredients = (): AvoidedIngredients => {
  const stored = store.useValue();
  return stored ? (JSON.parse(stored) as AvoidedIngredients) : {};
};

/** The same as query input, left out when empty to share the cached lists */
export const useAvoidInput = (): { avoid?: string[] } => {
  const avoid = Object.keys(useAvoidedIngredients()).sort();
  return avoid.length ? { avoid } : {};
};
