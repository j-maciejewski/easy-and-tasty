import { describe, expect, it } from "vitest";

import {
  getFilteredPath,
  parseRecipeFilters,
  parseRecipeSort,
} from "@/utils/recipeFilters";

const parse = (query: string) => {
  const params = new URLSearchParams(query);
  return parseRecipeFilters((name) => params.getAll(name));
};

describe("parseRecipeFilters", () => {
  it("reads every filter, with diets in a fixed order", () => {
    expect(
      parse("difficulty=easy&diet=gluten-free&diet=vegan&maxTime=30"),
    ).toEqual({
      diets: ["vegan", "gluten-free"],
      maxTime: 30,
      difficulty: "easy",
    });
  });

  it("ignores unknown values", () => {
    expect(parse("diet=keto&maxTime=abc&difficulty=extreme&q=x")).toEqual({});
    expect(parse("maxTime=-5")).toEqual({});
  });
});

describe("getFilteredPath", () => {
  const params = new URLSearchParams("sortBy=title&diet=vegan&maxTime=30");

  it("replaces the filters and keeps other params", () => {
    expect(
      getFilteredPath("/all-recipes", params, {
        diets: ["vegetarian", "dairy-free"],
        difficulty: "hard",
      }),
    ).toBe(
      "/all-recipes?sortBy=title&diet=vegetarian&diet=dairy-free&difficulty=hard",
    );
  });

  it("clears the filters", () => {
    expect(getFilteredPath("/all-recipes", params, {})).toBe(
      "/all-recipes?sortBy=title",
    );
    expect(
      getFilteredPath("/all-recipes", new URLSearchParams("diet=vegan"), {}),
    ).toBe("/all-recipes");
  });
});

describe("parseRecipeSort", () => {
  it("falls back to the newest first for unknown orders", () => {
    expect(parseRecipeSort("rating")).toBe("rating");
    expect(parseRecipeSort("toString")).toBe("createdAt");
    expect(parseRecipeSort(null)).toBe("createdAt");
  });
});
