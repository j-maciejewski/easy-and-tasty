import { describe, expect, it } from "vitest";

import { INGREDIENTS } from "@/constants/ingredients";
import { SLUG_PATTERN } from "@/utils";

import {
  getLinkedIngredients,
  matchIngredientLine,
  matchRecipeIngredients,
} from "./matchRecipeIngredients";

const recipe = (title: string, ...lines: string[]) => ({
  title,
  content: `### Ingredients:\n\n${lines.map((line) => `* ${line}`).join("\n")}\n\n### Instructions:\n\n1. Add the beef.`,
});

const split = (title: string, ...lines: string[]) => {
  const links = matchRecipeIngredients(recipe(title, ...lines));
  const slugs = (main: boolean) =>
    links.filter((link) => link.main === main).map((link) => link.ingredient);
  return { main: slugs(true), other: slugs(false) };
};

describe("ingredient catalogue", () => {
  const entries = Object.entries(INGREDIENTS);

  it("has slugs that fit the URL and the column", () => {
    for (const [slug] of entries) {
      expect(slug).toMatch(SLUG_PATTERN);
      expect(slug.length).toBeLessThanOrEqual(64);
    }
  });

  it("only refers to ingredients it has", () => {
    for (const [, { is = [], contains = [] }] of entries)
      for (const slug of [...is, ...contains])
        expect(INGREDIENTS).toHaveProperty([slug]);
  });

  it("finds each ingredient by its slug, name and aliases", () => {
    for (const [slug, { name = slug, aliases = [] }] of entries)
      for (const text of [slug, name, ...aliases])
        expect(matchIngredientLine(text), text).toEqual([slug]);
  });
});

describe("matchIngredientLine", () => {
  it.each([
    ["400 ml tin coconut milk", ["coconut-milk"]],
    ["100 g smooth peanut butter", ["peanut-butter"]],
    ["1 x 400 g tin butter beans", ["white-beans"]],
    ["1 large eggplant, diced", ["aubergines"]],
    ["1 butternut squash", ["squash"]],
    ["1 butter lettuce", ["lettuce"]],
    ["1/4 tsp freshly grated nutmeg", ["nutmeg"]],
    ["200 g fermented black beans (douchi)", ["fermented-black-beans"]],
    ["1 tsp allspice berries", ["allspice"]],
    ["1 vanilla bean", ["vanilla"]],
    ["2 tbsp red wine vinegar", ["vinegar"]],
    // The plural is the vegetable, the singular the spice
    ["2 peppers, sliced", ["peppers"]],
    ["Salt and pepper", ["salt", "black-pepper"]],
    ["2 scotch bonnet peppers", ["chillies"]],
    ["1 head of garlic (about 10 cloves)", ["garlic"]],
    ["4 whole cloves", ["cloves"]],
    // Accents, hyphens and apostrophes
    ["100 g crème fraîche", ["sour-cream"]],
    ["200 g black-eyed peas", ["black-eyed-beans"]],
    ["100 g goat’s cheese", ["cheese"]],
    // Alternatives count for both
    ["50 g butter or oil", ["butter", "oil"]],
    ["120 g guanciale (or bacon), cut into strips", ["pancetta", "bacon"]],
    ["500 ml beef or vegetable stock", ["beef-stock", "stock"]],
    ["8 small corn or flour tortillas", ["cornmeal", "bread"]],
    // What a line is for or says to leave out
    ["1 tbsp salt, for the pasta water", ["salt"]],
    ["200 g oats without raisins", ["oats"]],
    ["A piece of ginger the size of a walnut", ["ginger"]],
    ["1 sheet of baking paper", []],
  ])("%s", (line, slugs) => {
    expect(matchIngredientLine(line)).toEqual(slugs);
  });
});

describe("matchRecipeIngredients", () => {
  it("reads the ingredient list only", () => {
    expect(split("Soup", "200 g lentils", "1 carrot")).toEqual({
      main: ["lentils", "carrots"],
      other: [],
    });
  });

  it("links what an ingredient is made with, but not as a main one", () => {
    expect(split("Soup", "1 l chicken stock")).toEqual({
      main: [],
      other: ["chicken-stock", "chicken"],
    });
    expect(split("Stew", "2 tsp Worcestershire sauce").other).toEqual([
      "worcestershire-sauce",
      "anchovies",
      "fish",
    ]);
  });

  it("links broader ingredients the same way as the narrow one", () => {
    expect(split("Salad", "100 g feta")).toEqual({
      main: ["feta", "cheese"],
      other: ["milk"],
    });
  });

  it("is main when any line has it as main, in either order", () => {
    const stock = "1 l chicken stock";
    const chicken = "500 g chicken thighs";
    expect(split("Soup", stock, chicken).main).toEqual(["chicken"]);
    expect(split("Soup", chicken, stock).main).toEqual(["chicken"]);
  });

  it("treats staples as main only in dishes named after them", () => {
    const lines = ["3 onions", "1 tsp salt"];
    expect(split("Gravy", ...lines).main).toEqual([]);
    expect(split("French Onion Soup", ...lines).main).toEqual(["onions"]);
  });

  it("doesn't treat garnishes as main", () => {
    expect(split("Soup", "Crusty bread, to serve").main).toEqual([]);
    expect(split("Soup", "1 avocado (optional)").main).toEqual([]);
    expect(split("Soup", "50 g feta, plus extra to serve").main).toContain(
      "feta",
    );
  });

  it("returns nothing for a recipe without an ingredient list", () => {
    expect(
      matchRecipeIngredients({ title: "Beef", content: "Add the beef." }),
    ).toEqual([]);
  });
});

describe("getLinkedIngredients", () => {
  it("picks the title's ingredients first and skips broader ones", () => {
    expect(
      getLinkedIngredients(
        recipe(
          "Spinach and Feta Pie",
          "2 eggs",
          "1 tbsp olive oil",
          "200 g feta",
          "1 leek",
          "500 g spinach",
        ),
      ),
    ).toEqual([
      { slug: "feta", name: "Feta" },
      { slug: "spinach", name: "Spinach" },
      { slug: "eggs", name: "Eggs" },
    ]);
  });
});
