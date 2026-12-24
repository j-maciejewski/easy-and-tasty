import { describe, expect, it } from "vitest";

import {
  getIngredientGroups,
  splitIngredientsSection,
} from "./splitIngredientsSection";

const recipe = [
  "Intro with 2 eggs.",
  "",
  "### Ingredients:",
  "",
  "* 200 g spaghetti",
  "",
  "#### For the sauce",
  "",
  "* 100 ml cream",
  "",
  "### Instructions:",
  "",
  "1. Boil for 10 minutes.",
  "",
].join("\n");

describe("splitIngredientsSection", () => {
  it("splits around the ingredients section and keeps sub-headings in it", () => {
    const { before, ingredients, after } = splitIngredientsSection(recipe);
    expect(before).toBe("Intro with 2 eggs.\n\n");
    expect(ingredients).toBe(
      "### Ingredients:\n\n* 200 g spaghetti\n\n#### For the sauce\n\n* 100 ml cream\n\n",
    );
    expect(after).toBe("### Instructions:\n\n1. Boil for 10 minutes.\n");
    expect(before + ingredients + after).toBe(recipe);
  });

  it("accepts formatted and singular headings", () => {
    expect(
      splitIngredientsSection("## **Ingredient**\n* 1 egg").ingredients,
    ).toBe("## **Ingredient**\n* 1 egg");
  });

  it("accepts a parenthetical after the heading", () => {
    expect(
      splitIngredientsSection("## Ingredients (serves 4)\n* 1 egg").ingredients,
    ).toBe("## Ingredients (serves 4)\n* 1 egg");
  });

  it("runs to the end when nothing follows", () => {
    expect(splitIngredientsSection("# Ingredients\n* 1 egg").after).toBe("");
  });

  it("ignores headings inside code fences", () => {
    const markdown = "```\n# Ingredients\n```\nText";
    expect(splitIngredientsSection(markdown)).toEqual({
      before: markdown,
      ingredients: "",
      after: "",
    });
  });

  it("puts everything before when there is no ingredients heading", () => {
    expect(splitIngredientsSection("Just text")).toEqual({
      before: "Just text",
      ingredients: "",
      after: "",
    });
  });
});

describe("getIngredientGroups", () => {
  it("groups ingredients by sub-heading", () => {
    expect(getIngredientGroups(recipe)).toEqual([
      { title: null, items: ["200 g spaghetti"] },
      { title: "For the sauce", items: ["100 ml cream"] },
    ]);
  });

  it("reads a bold line as a sub-heading", () => {
    expect(
      getIngredientGroups(
        "### Ingredients\n\n**For the soup:**\n\n* 1 onion\n\n**To serve**\n\n* 1 egg",
      ),
    ).toEqual([
      { title: "For the soup", items: ["1 onion"] },
      { title: "To serve", items: ["1 egg"] },
    ]);
  });

  it("drops empty groups and returns nothing without a section", () => {
    expect(
      getIngredientGroups("### Ingredients\n\n#### Sauce:\n\n* 1 egg"),
    ).toEqual([{ title: "Sauce", items: ["1 egg"] }]);
    expect(getIngredientGroups("Just text")).toEqual([]);
  });
});
