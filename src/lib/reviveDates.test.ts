import { describe, expect, it } from "vitest";

import { reviveDates } from "./reviveDates";

// What `unstable_cache` hands back on a hit: the original value after JSON.stringify/JSON.parse
const roundTrip = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const created = new Date("2026-03-01T08:30:00.123Z");
const updated = new Date("2026-03-02T09:00:00.000Z");

describe("reviveDates", () => {
  it("revives top-level date fields after a JSON round trip", () => {
    const recipe = {
      id: 1,
      title: "Soup",
      createdAt: created,
      updatedAt: updated,
    };

    const revived = reviveDates(roundTrip(recipe));

    expect(revived.createdAt).toBeInstanceOf(Date);
    expect(revived).toEqual(recipe);
  });

  it("revives dates nested in arrays and objects", () => {
    const page = {
      nextCursor: null,
      recipes: [{ createdAt: created, author: { emailVerified: updated } }],
    };

    expect(reviveDates(roundTrip(page))).toEqual(page);
  });

  it("revives every timestamp column name", () => {
    const row = {
      createdAt: created,
      updatedAt: created,
      publishedAt: created,
      emailVerified: created,
      expires: created,
    };

    expect(reviveDates(roundTrip(row))).toEqual(row);
  });

  it("keeps null and missing dates", () => {
    const row = { publishedAt: null, updatedAt: undefined };

    expect(reviveDates(row)).toEqual({
      publishedAt: null,
      updatedAt: undefined,
    });
  });

  it("leaves values that are already Dates alone, as on a cache miss", () => {
    const row = { createdAt: created };

    expect(reviveDates(row).createdAt).toBe(created);
  });

  it("does not touch date-like strings under other keys", () => {
    const comment = { text: "2026-03-01T08:30:00.123Z", slug: "2026-03-01" };

    expect(reviveDates(comment)).toEqual(comment);
  });

  it("leaves an unparseable string under a date key as it is", () => {
    expect(reviveDates({ createdAt: "not a date" })).toEqual({
      createdAt: "not a date",
    });
  });

  it("passes primitives and empty values through", () => {
    expect(reviveDates(42)).toBe(42);
    expect(reviveDates(null)).toBeNull();
    expect(reviveDates(undefined)).toBeUndefined();
    expect(reviveDates([])).toEqual([]);
  });

  it("does not mutate its input", () => {
    const input = roundTrip({ createdAt: created });

    reviveDates(input);

    expect(typeof input.createdAt).toBe("string");
  });
});
