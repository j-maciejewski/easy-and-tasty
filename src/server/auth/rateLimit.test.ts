import { describe, expect, it, vi } from "vitest";

vi.mock("@/server/db", () => ({ db: {} }));

import { evaluate } from "./rateLimit";

describe("evaluate", () => {
  it("allows counts up to the limit", () => {
    expect(evaluate([{ limit: 3, count: 3, retryAfterMs: 1000 }])).toEqual({
      allowed: true,
    });
  });

  it("refuses past the limit and reports the wait", () => {
    expect(evaluate([{ limit: 3, count: 4, retryAfterMs: 1000 }])).toEqual({
      allowed: false,
      retryAfterMs: 1000,
    });
  });

  it("reports the longest wait among the counters that refuse", () => {
    expect(
      evaluate([
        { limit: 1, count: 2, retryAfterMs: 1000 },
        { limit: 1, count: 2, retryAfterMs: 9000 },
        { limit: 5, count: 1, retryAfterMs: 50_000 },
      ]),
    ).toEqual({ allowed: false, retryAfterMs: 9000 });
  });
});
