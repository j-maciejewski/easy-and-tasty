import { describe, expect, it } from "vitest";

import { uniqueViolationField } from "./uniqueViolation";

describe("uniqueViolationField", () => {
  it("reads the column from a drizzle-wrapped postgres error", () => {
    const error = new Error("Failed query", {
      cause: Object.assign(new Error("duplicate key"), {
        code: "23505",
        detail: "Key (slug)=(pasta) already exists.",
      }),
    });

    expect(uniqueViolationField(error)).toBe("slug");
  });

  it("falls back when the detail is missing", () => {
    expect(uniqueViolationField({ code: "23505" })).toBe("value");
  });

  it("ignores other errors", () => {
    expect(uniqueViolationField({ code: "23503" })).toBeNull();
    expect(uniqueViolationField(new Error("boom"))).toBeNull();
    expect(uniqueViolationField(undefined)).toBeNull();
  });
});
