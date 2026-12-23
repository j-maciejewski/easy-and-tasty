import { describe, expect, it } from "vitest";

import { SLOW_QUERY_MS, slowQueryMessage } from "./slowQuery";

describe("slowQueryMessage", () => {
  it("ignores fast and unfinished queries", () => {
    expect(
      slowQueryMessage({ query: "select 1", queued: 0, complete: 10 }),
    ).toBeNull();
    expect(
      slowQueryMessage({ query: "select 1", queued: 0, complete: null }),
    ).toBeNull();
  });

  it("logs slow queries with collapsed whitespace", () => {
    expect(
      slowQueryMessage({
        query: "select *\n  from recipes where id = $1",
        queued: 100,
        complete: 100 + SLOW_QUERY_MS + 0.4,
      }),
    ).toBe(
      `[db] slow query ${SLOW_QUERY_MS}ms: select * from recipes where id = $1`,
    );
  });

  it("truncates long query text", () => {
    const message = slowQueryMessage({
      query: `select ${"a,".repeat(500)}b`,
      queued: 0,
      complete: 1000,
    });
    expect(message).toMatch(/…$/);
    expect(message!.length).toBeLessThan(350);
  });
});
