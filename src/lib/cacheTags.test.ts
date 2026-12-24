import { describe, expect, it } from "vitest";

import {
  articleCacheTags,
  CACHE_TAGS,
  categoryCacheTags,
  changesSuggestedRecipes,
  cuisineCacheTags,
  recipeCacheTags,
} from "./cacheTags";

describe("CACHE_TAGS", () => {
  it("namespaces per-entity tags by kind", () => {
    expect(CACHE_TAGS.recipe("pasta")).toBe("recipe:pasta");
    expect(CACHE_TAGS.article("pasta")).toBe("article:pasta");
    expect(CACHE_TAGS.category("pasta")).toBe("category:pasta");
    expect(CACHE_TAGS.cuisine("pasta")).toBe("cuisine:pasta");
    expect(CACHE_TAGS.menu("pasta")).toBe("menu:pasta");
  });
});

describe("recipeCacheTags", () => {
  it("expires recipe lists and each given recipe", () => {
    expect(recipeCacheTags(["old-slug", "new-slug"])).toEqual([
      "recipes",
      "recipe:old-slug",
      "recipe:new-slug",
    ]);
  });

  it("still expires recipe lists when no recipe matched", () => {
    expect(recipeCacheTags([])).toEqual(["recipes"]);
  });

  it("leaves taxonomy and article entries alone", () => {
    const tags = recipeCacheTags(["pasta"]);

    expect(tags).not.toContain(CACHE_TAGS.categories);
    expect(tags).not.toContain(CACHE_TAGS.cuisines);
    expect(tags).not.toContain(CACHE_TAGS.articles);
  });
});

describe("articleCacheTags", () => {
  it("expires article lists and each given article", () => {
    expect(articleCacheTags(["old-slug", "new-slug"])).toEqual([
      "articles",
      "article:old-slug",
      "article:new-slug",
    ]);
  });
});

describe("categoryCacheTags", () => {
  it("expires category lists, the categories and their linked recipes", () => {
    expect(categoryCacheTags(["desserts"], ["brownies", "tiramisu"])).toEqual([
      "categories",
      "category:desserts",
      "recipe:brownies",
      "recipe:tiramisu",
    ]);
  });

  it("does not expire unrelated recipes or recipe lists", () => {
    const tags = categoryCacheTags(["desserts"], []);

    expect(tags).not.toContain(CACHE_TAGS.recipes);
    expect(tags.some((tag) => tag.startsWith("recipe:"))).toBe(false);
  });
});

describe("cuisineCacheTags", () => {
  it("expires cuisine lists, the cuisines and their linked recipes", () => {
    expect(cuisineCacheTags(["italian", "thai"], ["pasta"])).toEqual([
      "cuisines",
      "cuisine:italian",
      "cuisine:thai",
      "recipe:pasta",
    ]);
  });
});

describe("changesSuggestedRecipes", () => {
  const card = {
    title: "Pasta",
    description: "Quick",
    image: "a.jpg",
    difficulty: "easy",
    servings: 2,
    time: 20,
    published: true,
  };

  it("ignores edits that leave the card unchanged", () => {
    expect(changesSuggestedRecipes(card, { ...card })).toBe(false);
  });

  it("ignores card changes on drafts", () => {
    const draft = { ...card, published: false };
    expect(changesSuggestedRecipes(draft, { ...draft, title: "Soup" })).toBe(
      false,
    );
  });

  it("expires on card changes, publish state changes and unknown rows", () => {
    expect(changesSuggestedRecipes(card, { ...card, image: "b.jpg" })).toBe(
      true,
    );
    expect(changesSuggestedRecipes(card, { ...card, published: false })).toBe(
      true,
    );
    expect(changesSuggestedRecipes({ ...card, published: false }, card)).toBe(
      true,
    );
    expect(changesSuggestedRecipes(undefined, card)).toBe(true);
  });
});
