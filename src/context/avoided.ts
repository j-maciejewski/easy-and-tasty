"use client";

import { useSyncExternalStore } from "react";

import { AVOIDED_STORAGE_KEY } from "./avoidedScript";

/** Names by slug, so showing them doesn't need the ingredient catalogue */
export type AvoidedIngredients = Record<string, string>;

const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

// Kept in an attribute for the same reasons as the units
const getStored = () => document.documentElement.dataset.avoided ?? "";

const apply = (stored: string | null) => {
  const { dataset } = document.documentElement;
  if (stored) dataset.avoided = stored;
  else delete dataset.avoided;
  for (const listener of listeners) listener();
};

// Another tab with an old list would otherwise overwrite this one's
if (typeof window !== "undefined") {
  window.addEventListener("storage", ({ key, newValue }) => {
    if (key === AVOIDED_STORAGE_KEY) apply(newValue);
  });
}

export function setAvoidedIngredients(avoided: AvoidedIngredients) {
  const stored = Object.keys(avoided).length ? JSON.stringify(avoided) : null;
  apply(stored);
  try {
    if (stored) localStorage.setItem(AVOIDED_STORAGE_KEY, stored);
    else localStorage.removeItem(AVOIDED_STORAGE_KEY);
  } catch {}
}

/**
 * What the reader doesn't eat. Empty during hydration, so a list rendered on
 * the server must stay hidden under `<html data-avoided>` until this is filled.
 */
export const useAvoidedIngredients = (): AvoidedIngredients => {
  const stored = useSyncExternalStore(subscribe, getStored, () => "");
  return stored ? (JSON.parse(stored) as AvoidedIngredients) : {};
};

/** The same as query input, left out when empty to share the cached lists */
export const useAvoidInput = (): { avoid?: string[] } => {
  const avoid = Object.keys(useAvoidedIngredients()).sort();
  return avoid.length ? { avoid } : {};
};
