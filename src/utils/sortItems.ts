function compareValues(a: unknown, b: unknown): number {
  if (typeof a === "number" && typeof b === "number") return a - b;

  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();

  if (typeof a === "boolean" && typeof b === "boolean") {
    return Number(a) - Number(b);
  }

  return String(a).localeCompare(String(b), undefined, {
    sensitivity: "base",
  });
}

/**
 * Returns a sorted copy of `items` by `sortKey`. Supports numbers, Dates,
 * strings (case-insensitive) and booleans. `null`/`undefined` values are
 * always placed last, regardless of direction.
 */
export function sortItems<T>(
  items: T[],
  sortKey: keyof T,
  sortDir: "asc" | "desc" = "asc",
): T[] {
  const direction = sortDir === "asc" ? 1 : -1;

  return [...items].sort((a, b) => {
    const aValue = a[sortKey];
    const bValue = b[sortKey];

    const aMissing = aValue == null;
    const bMissing = bValue == null;

    if (aMissing && bMissing) return 0;
    if (aMissing) return 1;
    if (bMissing) return -1;

    return compareValues(aValue, bValue) * direction;
  });
}
