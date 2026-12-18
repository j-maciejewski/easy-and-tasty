import { describe, expect, it } from "vitest";

import { readingMinutes } from "./readingTime";

describe("readingMinutes", () => {
  it("is at least one minute", () => {
    expect(readingMinutes("")).toBe(1);
    expect(readingMinutes("## A short note")).toBe(1);
  });

  it("counts words, ignoring markdown punctuation", () => {
    expect(readingMinutes("**word** ".repeat(1000))).toBe(5);
    expect(readingMinutes("- don't stop\n".repeat(300))).toBe(3);
  });
});
