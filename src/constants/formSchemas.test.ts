import { describe, expect, it } from "vitest";

import { recipeFormSchema } from "@/constants/formSchemas";
import { slugify } from "@/utils/slugify";

const valid = {
  title: "Crème brûlée",
  image: "https://example.com/a.png",
  description: "Tasty",
  content: "Steps",
  difficulty: "easy",
  diets: [],
  budget: null,
  time: 30,
  prepTime: null,
  cookTime: null,
  servings: 2,
  cuisines: [1],
  categories: [1],
  published: false,
};

const fails = (patch: object) =>
  !recipeFormSchema.safeParse({ ...valid, ...patch }).success;

describe("recipe slugs", () => {
  it("transliterates accented titles", () => {
    expect(slugify("Crème brûlée")).toBe("creme-brulee");
  });

  it("yields an empty slug for non-latin titles, which the schema rejects", () => {
    expect(slugify("寿司")).toBe("");
    expect(fails({ title: "寿司" })).toBe(true);
  });
});

describe("recipeFormSchema", () => {
  it("accepts a valid recipe", () => {
    expect(fails({})).toBe(false);
  });

  it("labels a vegan recipe vegetarian and dairy-free too", () => {
    expect(
      recipeFormSchema.parse({ ...valid, diets: ["gluten-free", "vegan"] })
        .diets,
    ).toEqual(["vegetarian", "vegan", "gluten-free", "dairy-free"]);
    expect(fails({ diets: ["keto"] })).toBe(true);
  });

  it("keeps prep and cook time within the total", () => {
    expect(fails({ prepTime: 10, cookTime: 20 })).toBe(false);
    expect(fails({ prepTime: 10, cookTime: 0 })).toBe(false);
    expect(fails({ prepTime: 11, cookTime: 20 })).toBe(true);
    expect(fails({ cookTime: 31 })).toBe(true);
    expect(fails({ prepTime: 0 })).toBe(true);
  });
});
