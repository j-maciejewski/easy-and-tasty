/**
 * Every timestamp column in `@/server/db/schema`, by property name. Only these keys are revived, so
 * user content that happens to look like an ISO date (a title, a comment) is never turned into a Date.
 */
const DATE_KEYS = new Set([
  "createdAt",
  "updatedAt",
  "publishedAt",
  "emailVerified",
  "expires",
]);

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (typeof value !== "object" || value === null) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
};

const revive = (value: unknown, key?: string): unknown => {
  if (key !== undefined && DATE_KEYS.has(key) && typeof value === "string") {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date;
  }

  if (Array.isArray(value)) return value.map((item) => revive(item));

  if (isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, revive(v, k)]),
    );
  }

  return value;
};

/**
 * Restores the `Date` fields of a value that went through a JSON round trip, as `unstable_cache`
 * results do on a cache hit (a miss returns the original Dates, which are kept as they are).
 * Walks arrays and plain objects at any depth and returns a copy; the input is not mutated.
 */
export const reviveDates = <T>(value: T): T => revive(value) as T;
