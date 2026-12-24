"use client";

import type { Units } from "@/utils";

import { createStoredChoice } from "./storedChoice";
import { UNITS_STORAGE_KEY } from "./unitsScript";

const store = createStoredChoice("units", UNITS_STORAGE_KEY);

export const setUnits = (units: Units) => store.save(units);

/**
 * The reader's units. "metric" during hydration, so anything visible on load
 * must follow `<html data-units>` in CSS instead (see `UnitText`).
 */
export const useUnits = (): Units =>
  store.useValue() === "us" ? "us" : "metric";
