import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { APP_URL: "https://example.test" } }));

import { APP_NAME } from "@/constants/site";

import {
  absoluteUrl,
  getArticleStructuredData,
  getBreadcrumbStructuredData,
  getRecipeListStructuredData,
  getRecipeStructuredData,
} from "./structuredData";

const organization = {
  "@type": "Organization",
  name: APP_NAME,
  url: "https://example.test/",
};

const recipe = {
  title: "Spaghetti carbonara",
  description: "Silky Roman pasta with eggs and pecorino.",
  image: "/images/carbonara.webp",
  slug: "spaghetti-carbonara",
  content: [
    "## Ingredients",
    "- 200 g spaghetti",
    "- 2 eggs",
    "## Instructions",
    "1. Boil the pasta.",
    "2. Toss with the eggs.",
  ].join("\n"),
  time: 25,
  prepTime: null,
  cookTime: null,
  servings: 2,
  createdAt: new Date("2026-01-01T10:00:00Z"),
  updatedAt: new Date("2026-02-01T10:00:00Z"),
  publishedAt: new Date("2026-01-05T10:00:00Z"),
  avgRating: 4.5,
  ratingsCount: 12,
  categories: [{ name: "Pasta" }, { name: "Dinner" }],
  cuisines: [{ name: "Italian" }],
  diets: ["vegetarian" as const, "dairy-free" as const],
};

const article = {
  title: "How to salt pasta water",
  description: "A quick guide.",
  image: "/images/water.webp",
  slug: "salt-pasta-water",
  createdAt: new Date("2026-03-01T08:00:00Z"),
  updatedAt: null,
  publishedAt: new Date("2026-03-02T08:00:00Z"),
};

describe("absoluteUrl", () => {
  it("resolves paths against APP_URL", () => {
    expect(absoluteUrl("/recipe/soup")).toBe(
      "https://example.test/recipe/soup",
    );
    expect(absoluteUrl("recipe/soup")).toBe("https://example.test/recipe/soup");
  });

  it("leaves absolute URLs (e.g. CDN images) untouched", () => {
    expect(absoluteUrl("https://cdn.example.net/a.jpg")).toBe(
      "https://cdn.example.net/a.jpg",
    );
  });
});

describe("getRecipeStructuredData", () => {
  it("builds a complete schema.org Recipe", () => {
    expect(getRecipeStructuredData(recipe)).toEqual({
      "@context": "https://schema.org",
      "@type": "Recipe",
      name: "Spaghetti carbonara",
      description: "Silky Roman pasta with eggs and pecorino.",
      image: ["https://example.test/images/carbonara.webp"],
      url: "https://example.test/recipe/spaghetti-carbonara",
      mainEntityOfPage: "https://example.test/recipe/spaghetti-carbonara",
      datePublished: "2026-01-05T10:00:00.000Z",
      dateModified: "2026-02-01T10:00:00.000Z",
      totalTime: "PT25M",
      recipeYield: "2",
      recipeCategory: ["Pasta", "Dinner"],
      recipeCuisine: ["Italian"],
      suitableForDiet: [
        "https://schema.org/VegetarianDiet",
        "https://schema.org/LowLactoseDiet",
      ],
      recipeIngredient: ["200 g spaghetti", "2 eggs"],
      recipeInstructions: [
        { "@type": "HowToStep", text: "Boil the pasta." },
        { "@type": "HowToStep", text: "Toss with the eggs." },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: 4.5,
        ratingCount: 12,
        bestRating: 5,
        worstRating: 1,
      },
      author: organization,
      publisher: organization,
    });
  });

  it("adds prep and cook time when both are known", () => {
    expect(
      getRecipeStructuredData({ ...recipe, prepTime: 15, cookTime: 0 }),
    ).toMatchObject({ prepTime: "PT15M", cookTime: "PT0M" });
    expect(
      getRecipeStructuredData({ ...recipe, prepTime: 15 }),
    ).not.toHaveProperty("prepTime");
  });

  it("expresses time over an hour as an ISO 8601 duration in minutes", () => {
    expect(getRecipeStructuredData({ ...recipe, time: 90 }).totalTime).toBe(
      "PT90M",
    );
  });

  it("omits optional fields instead of emitting empty values", () => {
    const data = getRecipeStructuredData({
      ...recipe,
      content: "No structured sections here.",
      ratingsCount: 0,
      avgRating: 0,
      categories: [],
      cuisines: [],
    });

    for (const key of [
      "recipeCategory",
      "recipeCuisine",
      "recipeIngredient",
      "recipeInstructions",
      "aggregateRating",
    ]) {
      expect(data).not.toHaveProperty(key);
    }
  });

  it("falls back to createdAt and publishedAt for unpublished, unedited recipes", () => {
    const draft = getRecipeStructuredData({
      ...recipe,
      publishedAt: null,
      updatedAt: null,
    });
    expect(draft.datePublished).toBe("2026-01-01T10:00:00.000Z");
    expect(draft.dateModified).toBeUndefined();

    const neverEdited = getRecipeStructuredData({ ...recipe, updatedAt: null });
    expect(neverEdited.dateModified).toBe("2026-01-05T10:00:00.000Z");
  });

  it("accepts dates serialised as strings", () => {
    const data = getRecipeStructuredData({
      ...recipe,
      publishedAt: "2026-01-05T10:00:00Z" as unknown as Date,
    });

    expect(data.datePublished).toBe("2026-01-05T10:00:00.000Z");
  });

  it("serialises to JSON without undefined leaking in", () => {
    const json = JSON.parse(
      JSON.stringify(
        getRecipeStructuredData({
          ...recipe,
          publishedAt: null,
          updatedAt: null,
        }),
      ),
    );

    expect(json).not.toHaveProperty("dateModified");
  });
});

describe("getArticleStructuredData", () => {
  it("builds a schema.org Article", () => {
    expect(getArticleStructuredData(article)).toEqual({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "How to salt pasta water",
      description: "A quick guide.",
      image: ["https://example.test/images/water.webp"],
      url: "https://example.test/salt-pasta-water",
      mainEntityOfPage: "https://example.test/salt-pasta-water",
      datePublished: "2026-03-02T08:00:00.000Z",
      dateModified: "2026-03-02T08:00:00.000Z",
      author: organization,
      publisher: organization,
    });
  });

  it("omits the image when the article has none", () => {
    expect(
      getArticleStructuredData({ ...article, image: null }),
    ).not.toHaveProperty("image");
  });
});

describe("getRecipeListStructuredData", () => {
  it("numbers recipes from 1 and links their pages", () => {
    expect(
      getRecipeListStructuredData([{ slug: "soup" }, { slug: "stew" }])
        .itemListElement,
    ).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        url: "https://example.test/recipe/soup",
      },
      {
        "@type": "ListItem",
        position: 2,
        url: "https://example.test/recipe/stew",
      },
    ]);
  });
});

describe("getBreadcrumbStructuredData", () => {
  it("numbers items from 1 and makes their URLs absolute", () => {
    expect(
      getBreadcrumbStructuredData([
        { label: "Home", href: "/" },
        { label: "Recipes", href: "/recipes" },
        { label: "Carbonara", href: "/recipe/spaghetti-carbonara" },
      ]),
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://example.test/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Recipes",
          item: "https://example.test/recipes",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Carbonara",
          item: "https://example.test/recipe/spaghetti-carbonara",
        },
      ],
    });
  });

  it("returns an empty list for no items", () => {
    expect(getBreadcrumbStructuredData([]).itemListElement).toEqual([]);
  });
});
