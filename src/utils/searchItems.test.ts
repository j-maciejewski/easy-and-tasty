import { describe, expect, it } from "vitest";

import { foldText, searchItems } from "@/utils/searchItems";

type Item = { name: string; description: string | null; views: number };

const items: Item[] = [
  { name: "Tomato Soup", description: "Warm and cozy", views: 10 },
  { name: "Pancakes", description: null, views: 42 },
  { name: "Greek Salad", description: "Fresh tomato and feta", views: 7 },
];

describe("foldText", () => {
  it.each([
    ["Żurek", "zurek"],
    ["Gołąbki", "golabki"],
    ["Bún Chả", "bun cha"],
    ["Pancakes 🥞", "pancakes 🥞"],
  ])("folds %s without changing its length", (text, folded) => {
    expect(foldText(text)).toBe(folded);
    expect(folded).toHaveLength(text.length);
  });
});

describe("searchItems", () => {
  it("ignores accents on either side", () => {
    const crepes = [{ name: "Crêpes" }];
    expect(searchItems(crepes, ["name"], "crepe")).toEqual(crepes);
    expect(searchItems(items, ["name"], "sálad")).toEqual([items[2]]);
  });

  it("matches case-insensitively", () => {
    expect(searchItems(items, ["name"], "SOUP")).toEqual([items[0]]);
    expect(searchItems(items, ["name"], "pAnCaKeS")).toEqual([items[1]]);
  });

  it("matches substrings", () => {
    expect(searchItems(items, ["name"], "cake")).toEqual([items[1]]);
  });

  it("matches across any of the given keys", () => {
    expect(searchItems(items, ["name", "description"], "tomato")).toEqual([
      items[0],
      items[2],
    ]);
  });

  it("only searches the given keys", () => {
    expect(searchItems(items, ["name"], "feta")).toEqual([]);
  });

  it("ignores non-string values", () => {
    expect(searchItems(items, ["views"], "42")).toEqual([]);
    expect(searchItems(items, ["description"], "null")).toEqual([]);
  });

  it("returns every item with a string field for an empty search term", () => {
    expect(searchItems(items, ["name"], "")).toEqual(items);
    expect(searchItems(items, ["description"], "")).toEqual([
      items[0],
      items[2],
    ]);
  });

  it("returns an empty array for empty input or no keys", () => {
    expect(searchItems([], ["name"], "soup")).toEqual([]);
    expect(searchItems(items, [], "soup")).toEqual([]);
  });

  it("preserves the original order and does not mutate the input", () => {
    const copy = [...items];
    searchItems(items, ["name", "description"], "a");
    expect(items).toEqual(copy);
  });
});
