import { describe, expect, it } from "vitest";

import {
  getSearchPath,
  MAX_SEARCH_LENGTH,
  normalizeSearchQuery,
  parseSearchQuery,
} from "@/utils/searchQuery";

const ZERO_WIDTH_SPACE = String.fromCodePoint(0x200b);

describe("normalizeSearchQuery", () => {
  it("trims and collapses whitespace", () => {
    expect(normalizeSearchQuery("  chicken \t\n  curry  ")).toBe(
      "chicken curry",
    );
  });

  it("replaces control and zero-width characters", () => {
    expect(normalizeSearchQuery(`chick\u0000en${ZERO_WIDTH_SPACE}curry`)).toBe(
      "chick en curry",
    );
  });

  it("folds compatibility characters", () => {
    expect(normalizeSearchQuery("ｃｈｉｃｋｅｎ")).toBe("chicken");
  });

  it("caps the length without splitting a character", () => {
    const capped = normalizeSearchQuery("🍅".repeat(MAX_SEARCH_LENGTH + 10));
    expect(Array.from(capped)).toHaveLength(MAX_SEARCH_LENGTH);
    expect(capped).toBe("🍅".repeat(MAX_SEARCH_LENGTH));
  });

  it("doesn't leave trailing whitespace after capping", () => {
    const raw = `${"a".repeat(MAX_SEARCH_LENGTH - 1)} b`;
    expect(normalizeSearchQuery(raw)).toBe("a".repeat(MAX_SEARCH_LENGTH - 1));
  });
});

describe("parseSearchQuery", () => {
  it("keeps the cleaned text for websearch_to_tsquery", () => {
    expect(parseSearchQuery(' "olive oil"  -garlic ').text).toBe(
      '"olive oil" -garlic',
    );
  });

  it("prefix-matches every word", () => {
    expect(parseSearchQuery("Chick bre").prefix).toBe("'chick':* & 'bre':*");
  });

  it("keeps excluded words whole", () => {
    expect(parseSearchQuery("soup -onion").prefix).toBe("'soup':* & !'onion'");
  });

  it("treats a hyphen inside a word as a separator, not a negation", () => {
    expect(parseSearchQuery("stir-fry").prefix).toBe("'stir':* & 'fry':*");
  });

  it("ignores the `or` operator and phrase quotes", () => {
    expect(parseSearchQuery('"rice noodles" or pasta').prefix).toBe(
      "'rice':* & 'noodles':* & 'pasta':*",
    );
  });

  it("strips tsquery syntax so the result can't fail to parse", () => {
    expect(parseSearchQuery("ham & (cheese | !egg):* <-> 'x'").prefix).toBe(
      "'ham':* & 'cheese':* & 'egg':*",
    );
  });

  it("treats % and _ as plain text rather than wildcards", () => {
    const parsed = parseSearchQuery("100% rye_bread");
    expect(parsed.text).toBe("100% rye_bread");
    expect(parsed.prefix).toBe("'100':* & 'rye':* & 'bread':*");
  });

  it("keeps accented and non-Latin letters", () => {
    expect(parseSearchQuery("jalapeño 麻婆").prefix).toBe(
      "'jalapeño':* & '麻婆':*",
    );
  });

  it("drops one-character words and duplicates", () => {
    expect(parseSearchQuery("a pie a PIE").prefix).toBe("'pie':*");
  });

  it("caps the number of terms", () => {
    const words = Array.from({ length: 12 }, (_, i) => `w${i}`).join(" ");
    expect(parseSearchQuery(words).prefix?.split(" & ")).toHaveLength(8);
  });

  it("returns no prefix query without a word to search by", () => {
    expect(parseSearchQuery("").prefix).toBeNull();
    expect(parseSearchQuery("!!! ???").prefix).toBeNull();
    expect(parseSearchQuery("-onion").prefix).toBeNull();
  });
});

describe("getSearchPath", () => {
  it("encodes the normalized query", () => {
    expect(getSearchPath("  mac & cheese ")).toBe("/search?q=mac+%26+cheese");
  });

  it("drops a blank query", () => {
    expect(getSearchPath("   ")).toBe("/search");
  });
});
