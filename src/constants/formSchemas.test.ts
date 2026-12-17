import { describe, expect, it } from "vitest";

import { recipeFormSchema } from "@/constants/formSchemas";
import { slugify } from "@/utils/slugify";

const valid = {
  title: "Crème brûlée",
  image: "https://example.com/a.png",
  description: "Tasty",
  content: "Steps",
  difficulty: "easy",
  time: 30,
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

  it("rejects an empty image", () => {
    expect(fails({ image: "" })).toBe(true);
  });
});
