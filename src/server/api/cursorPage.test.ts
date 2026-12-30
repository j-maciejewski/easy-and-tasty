import { type SQL, sql } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));

import { articles, recipes } from "@/server/db/schema";

import { cursorPage, getNextCursor } from "./helpers";

const page = (value: string, sortBy: "createdAt" | "title" = "createdAt") =>
  cursorPage(articles, sortBy, { value, id: 1 });

describe("cursorPage", () => {
  it.each([
    "2026-01-31 09:30:00.123456+00",
    "2026-01-31 09:30:00+00",
    "2026-01-31 09:30:00.1+05:30",
  ])("accepts the Postgres timestamp %s", (value) => {
    expect(() => page(value)).not.toThrow();
  });

  it.each([
    "",
    "foo 1",
    "2026-02-30 09:30:00+00",
    "2026-01-31 25:30:00+00",
    "0000-01-31 09:30:00+00",
  ])("rejects %j as a bad request", (value) => {
    expect(() => page(value)).toThrow(
      expect.objectContaining({ code: "BAD_REQUEST" }),
    );
  });

  it("takes any text when sorting by title", () => {
    expect(() => page("Żurek", "title")).not.toThrow();
    expect(() => page("\0", "title")).toThrow("Invalid cursor");
  });

  const numericPage = (sortBy: "rating" | "time", value: string) =>
    cursorPage(
      { id: recipes.id, rating: sql`score`, time: recipes.time },
      sortBy,
      {
        value,
        id: 7,
      },
    );

  it.each([
    ["rating", "0"],
    ["rating", "4.083333333333333"],
    ["time", "45"],
    ["time", "2147483647"],
  ] as const)("accepts the %s %s", (sortBy, value) => {
    expect(() => numericPage(sortBy, value)).not.toThrow();
  });

  it.each([
    ["rating", ""],
    ["rating", "NaN"],
    ["rating", "1e400"],
    ["rating", "-1"],
    ["time", ""],
    ["time", "4.5"],
    ["time", "2147483648"],
  ] as const)("rejects the %s %j as a bad request", (sortBy, value) => {
    expect(() => numericPage(sortBy, value)).toThrow(
      expect.objectContaining({ code: "BAD_REQUEST" }),
    );
  });

  it("continues below the last rating and above the last time", () => {
    const toQuery = (query?: SQL) => new PgDialect().sqlToQuery(query!);

    expect(toQuery(numericPage("rating", "4.083333333333333").where)).toEqual(
      expect.objectContaining({
        sql: expect.stringMatching(/^\(score, .+\) < \(\$1::float8, \$2\)$/),
        params: ["4.083333333333333", 7],
      }),
    );
    expect(toQuery(numericPage("time", "45").where).sql).toMatch(
      /"time", .+\) > \(\$1::int, \$2\)$/,
    );
  });
});

describe("getNextCursor", () => {
  const results = [
    { id: 9, cursorValue: "4.5" },
    { id: 3, cursorValue: "4.083333333333333" },
  ];

  it("points at the last row of a full page", () => {
    expect(getNextCursor(results, 2)).toEqual({
      value: "4.083333333333333",
      id: 3,
    });
  });

  it("ends the list after a short or empty page", () => {
    expect(getNextCursor(results, 3)).toBeNull();
    expect(getNextCursor([], 3)).toBeNull();
  });
});
