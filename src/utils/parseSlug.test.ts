import { describe, expect, it } from "vitest";

import { parseSlug } from "@/utils/parseSlug";

describe("parseSlug", () => {
  it("lowercases and joins words with hyphens", () => {
    expect(parseSlug("Easy Pancakes")).toBe("easy-pancakes");
  });

  it("trims surrounding whitespace", () => {
    expect(parseSlug("  Tomato Soup  ")).toBe("tomato-soup");
  });

  it("collapses runs of whitespace, punctuation and hyphens", () => {
    expect(parseSlug("Mac  &  Cheese -- Classic!")).toBe("mac-cheese-classic");
    expect(parseSlug("a\t\nb")).toBe("a-b");
  });

  it("strips leading and trailing separators", () => {
    expect(parseSlug("--Hello, World!--")).toBe("hello-world");
    expect(parseSlug("!!!")).toBe("");
  });

  it("keeps digits and underscores", () => {
    expect(parseSlug("Top 10 snack_ideas")).toBe("top-10-snack_ideas");
  });

  it("returns an empty string for empty input", () => {
    expect(parseSlug("")).toBe("");
    expect(parseSlug("   ")).toBe("");
  });

  it("is idempotent", () => {
    const slug = parseSlug("Chicken Tikka Masala (Spicy)");
    expect(parseSlug(slug)).toBe(slug);
  });

  // BUG: `\W` treats non-ASCII letters as separators, so "Żurek" becomes
  // "urek" and "Crème brûlée" becomes "cr-me-br-l-e". Expected behaviour is to
  // transliterate diacritics (or at least keep the letters).
  it.todo(
    'transliterates diacritics ("Crème Brûlée" -> "creme-brulee", "Żurek" -> "zurek")',
  );
});
