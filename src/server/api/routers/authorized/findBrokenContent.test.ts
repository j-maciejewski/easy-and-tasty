import { describe, expect, it } from "vitest";

import type { HomeSection, PageSection } from "@/constants";

import { findBrokenContent, type SiteContent } from "./findBrokenContent";

const publishedAt = new Date("2026-01-01");

const recipe = (id: number, overrides = {}) => ({
  id,
  slug: `recipe-${id}`,
  title: `Recipe ${id}`,
  image: "https://example.com/a.jpg",
  content: "Cook it.",
  time: 30,
  difficulty: "easy",
  publishedAt,
  ...overrides,
});

const article = (id: number, overrides = {}) => ({
  id,
  slug: `article-${id}`,
  title: `Article ${id}`,
  image: "https://example.com/a.jpg",
  content: "Read it.",
  publishedAt,
  ...overrides,
});

const sections = (...items: PageSection[]) => JSON.stringify(items);

const find = (overrides: Partial<SiteContent> = {}) => {
  const recipes = overrides.recipes ?? [recipe(1)];
  const links = recipes.map(({ id }) => ({ recipeId: id, id: 1 }));

  return findBrokenContent({
    siteUrl: "https://site.test",
    recipes,
    articles: [article(1)],
    categories: { items: [{ id: 1, slug: "dinner", publishedAt }], links },
    cuisines: { items: [{ id: 1, slug: "italian", publishedAt }], links },
    menus: [],
    homeSections: [],
    ...overrides,
  });
};

const issuesOf = (overrides: Partial<SiteContent>) =>
  find(overrides).flatMap(({ issues }) => issues);

describe("findBrokenContent", () => {
  it("returns nothing when everything is fine", () => {
    expect(find()).toEqual([]);
  });

  it("reports links to missing and draft menus", () => {
    expect(
      issuesOf({
        recipes: [
          recipe(1, {
            content: "[a](/menus/feast) [b](/menus/draft) [c](/menus/gone)",
          }),
        ],
        menus: [
          { id: 1, slug: "feast", publishedAt },
          { id: 2, slug: "draft", publishedAt: null },
        ],
      }),
    ).toEqual([
      "Links to /menus/draft, which isn't published",
      "Links to /menus/gone, which doesn't exist",
    ]);
  });

  it("reports missing images, content, categories and cuisines", () => {
    const none = { items: [], links: [] };
    const items = find({
      recipes: [recipe(1, { image: "", content: " " })],
      articles: [
        article(1, { image: null, content: "", publishedAt: null }),
        article(2, {
          content: sections({ id: "a", type: "markdown", content: " " }),
        }),
      ],
      categories: none,
      cuisines: none,
    });

    expect(items).toEqual([
      {
        type: "article",
        id: 2,
        title: "Article 2",
        isPublished: true,
        issues: ["No content"],
      },
      {
        type: "recipe",
        id: 1,
        title: "Recipe 1",
        isPublished: true,
        issues: ["No image", "No content", "No category", "No cuisine"],
      },
      {
        type: "article",
        id: 1,
        title: "Article 1",
        isPublished: false,
        issues: ["No image", "No content"],
      },
    ]);
  });

  it("reports links to missing and unpublished content once", () => {
    const content = [
      "[a](/recipe/gone) [again](/recipe/gone#top)",
      '[b](https://site.test/article-9 "t") <a href="/recipe/recipe-2">c</a>',
      "[d][ref] [e](/cuisines/gone) [f](http://)",
      "",
      "[ref]: /no-such-page",
    ].join("\n");

    expect(
      issuesOf({
        recipes: [recipe(1, { content }), recipe(2, { publishedAt: null })],
        articles: [article(9, { publishedAt: null })],
      }),
    ).toEqual([
      "Links to /recipe/gone, which doesn't exist",
      "Links to /article-9, which isn't published",
      "Links to /recipe/recipe-2, which isn't published",
      "Links to /no-such-page, which doesn't exist",
      "Links to /cuisines/gone, which doesn't exist",
      'Link "http://" isn\'t a valid address',
    ]);
  });

  it("accepts working, external, anchor, file and static page links", () => {
    const content = [
      "[a](/recipe/recipe-1/) [b](/article-1?x=1) [c](/categories/dinner)",
      "[d](https://other.test/recipe/gone) [e](mailto:a@b.test) [f](#tips)",
      "[g](/) [h](/search?q=x) [i](/logo.png) [j](/all-recipes) `[k](/gone)`",
    ].join("\n");

    expect(
      issuesOf({
        recipes: [recipe(1), recipe(2, { content, publishedAt: null })],
      }),
    ).toEqual([]);
  });

  it("reports hand-picked items that are gone and sections left empty", () => {
    const content = sections(
      {
        id: "a",
        type: "recipe_carousel",
        recipeFeed: { mode: "specific", recipeIds: [1, 8, 9], limit: 6 },
      },
      {
        id: "b",
        type: "articles_list",
        heading: "Read next",
        articleFeed: { mode: "specific", articleIds: [1, 2], limit: 6 },
      },
    );

    expect(
      issuesOf({
        articles: [article(1, { content }), article(2, { publishedAt: null })],
      }),
    ).toEqual([
      "Recipe carousel section: 2 hand-picked recipes no longer exist",
      '"Read next" section: 1 hand-picked article isn\'t published',
      '"Read next" section: has nothing to show',
    ]);
  });

  it("checks the home page's sections and banner links", () => {
    const homeSections: HomeSection[] = [
      { id: "a", type: "banner", title: "Hi", image: "x", href: "/gone" },
      { id: "b", type: "recipe_grid", offset: 1, limit: 3 },
      {
        id: "c",
        type: "recipes_list",
        heading: "Quick",
        recipeFeed: { mode: "random", recipeIds: [], limit: 6, maxTime: 10 },
      },
      { id: "d", type: "recipes_group", taxonomy: "cuisines", slug: "thai" },
      { id: "e", type: "recipes_group", taxonomy: "cuisines", slug: "italian" },
      { id: "f", type: "recipe_full_card" },
    ];

    expect(find({ homeSections })).toEqual([
      {
        type: "home",
        id: 0,
        title: "Home page",
        isPublished: true,
        issues: [
          "Links to /gone, which doesn't exist",
          "Recipe grid section: has nothing to show",
          '"Quick" section: has nothing to show',
          'Recipes group section: the cuisine "thai" doesn\'t exist',
        ],
      },
    ]);
  });
});
