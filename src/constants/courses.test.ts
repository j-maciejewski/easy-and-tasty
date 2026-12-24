import { describe, expect, it } from "vitest";

import { groupByCourse } from "./courses";
import { menuFormSchema } from "./formSchemas";

describe("groupByCourse", () => {
  it("lists courses in serving order and keeps the order within each", () => {
    const groups = groupByCourse([
      { id: 1, course: "dessert" },
      { id: 2, course: "starter" },
      { id: 3, course: "dessert" },
    ]);

    expect(
      groups.map(({ course, recipes }) => [course, recipes.map((r) => r.id)]),
    ).toEqual([
      ["starter", [2]],
      ["dessert", [1, 3]],
    ]);
  });

  it("returns nothing for a menu without recipes", () => {
    expect(groupByCourse([])).toEqual([]);
  });
});

describe("menuFormSchema", () => {
  const menu = {
    title: "Italian dinner",
    slug: "italian-dinner",
    description: "Four courses for a slow evening.",
    image: "",
    published: true,
  };
  const isValid = (recipes: { id: number; course: string }[]) =>
    menuFormSchema.safeParse({ ...menu, recipes }).success;

  it("needs at least one recipe", () => {
    expect(isValid([])).toBe(false);
    expect(isValid([{ id: 1, course: "main" }])).toBe(true);
  });

  it("rejects a recipe listed twice and unknown courses", () => {
    expect(
      isValid([
        { id: 1, course: "main" },
        { id: 1, course: "side" },
      ]),
    ).toBe(false);
    expect(isValid([{ id: 1, course: "brunch" }])).toBe(false);
  });
});
