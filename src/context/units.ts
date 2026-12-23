"use client";

import { useSyncExternalStore } from "react";

import type { Units } from "@/utils";

import { UNITS_STORAGE_KEY } from "./unitsScript";

const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

// The attribute is the source of truth, so a choice lasts the visit even when
// storage is blocked, and CSS can show it before React runs
const getUnits = (): Units =>
  document.documentElement.dataset.units === "us" ? "us" : "metric";

export function setUnits(units: Units) {
  document.documentElement.dataset.units = units;
  try {
    localStorage.setItem(UNITS_STORAGE_KEY, units);
  } catch {}
  for (const listener of listeners) listener();
}

/**
 * The reader's units. "metric" during hydration, so anything visible on load
 * must follow `<html data-units>` in CSS instead (see `UnitText`).
 */
export const useUnits = () =>
  useSyncExternalStore(subscribe, getUnits, (): Units => "metric");
