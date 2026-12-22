import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { homeSectionsSchema } from "@/constants/homeSections";
import { pageSectionsSchema } from "@/constants/pageSections";
import { parseRecipeContent } from "@/utils";

import { MORE_ARTICLES, PAGES } from "./articles";
import { ARTICLES, CATEGORIES, CUISINES, RECIPES } from "./data";
import { ALL_MORE_RECIPES, MORE_RECIPES } from "./recipes";
import { HOME_SECTIONS, NAVIGATION } from "./site";

const articles = [...PAGES, ...ARTICLES, ...MORE_ARTICLES];
const localImages = [
  ...RECIPES.map(({ image }) => image),
  ...MORE_RECIPES.map(({ slug }) => `/mock/recipes/${slug}.webp`),
  ...articles.map(({ image }) => image),
  ...HOME_SECTIONS.flatMap((s) => (s.type === "banner" ? [s.image] : [])),
  ...[...RECIPES, ...MORE_RECIPES].flatMap(({ content }) =>
    [...content.matchAll(/!\[[^\]]+\]\(([^)]+)\)/g)].map(([, src]) => src!),
  ),
].filter((image): image is string => !!image?.startsWith("/"));

describe("seed content", () => {
  it("uses each slug and title once", () => {
    for (const rows of [[...RECIPES, ...MORE_RECIPES], articles]) {
      expect(new Set(rows.map(({ slug }) => slug)).size).toBe(rows.length);
      expect(new Set(rows.map(({ title }) => title)).size).toBe(rows.length);
    }
  });

  it.each(ALL_MORE_RECIPES)(
    "$slug parses into ingredients and steps",
    (recipe) => {
      const { ingredients, instructions } = parseRecipeContent(recipe.content);
      expect(ingredients.length).toBeGreaterThan(2);
      expect(instructions.length).toBeGreaterThan(3);
      expect(recipe.content.length).toBeLessThanOrEqual(8192);
    },
  );

  it("stores sections the site can render", () => {
    for (const { content } of articles)
      pageSectionsSchema.parse(JSON.parse(content));
    homeSectionsSchema.parse(HOME_SECTIONS);
  });

  it.each([
    ["categories", CATEGORIES],
    ["cuisines", CUISINES],
  ] as const)("has at least 8 recipes in all %s", (key, taxonomy) => {
    const counts = taxonomy.map(({ id, slug }) => ({
      slug,
      recipes:
        RECIPES.filter((recipe) => recipe[key].includes(id)).length +
        ALL_MORE_RECIPES.filter((recipe) => recipe[key].includes(slug)).length,
    }));
    expect(counts.filter(({ recipes }) => recipes < 8)).toEqual([]);
  });

  it("has a file for every local image", () => {
    expect(localImages.filter((i) => !existsSync(`public${i}`))).toEqual([]);
  });

  it("links only to seeded recipes and articles", () => {
    const slugs = new Set(
      [...RECIPES, ...MORE_RECIPES].map(({ slug }) => slug),
    );
    const linked = articles.flatMap(({ content }) =>
      [...content.matchAll(/\/recipe\/([\w-]+)/g)].map(([, slug]) => slug!),
    );
    expect(linked.filter((slug) => !slugs.has(slug))).toEqual([]);

    const known = new Set([
      "/all-recipes",
      "/categories",
      "/cuisines",
      "/articles",
      ...articles.map(({ slug }) => `/${slug}`),
    ]);
    const nav = NAVIGATION.flatMap(({ href, sublinks }) => [
      ...(href ? [href] : []),
      ...(sublinks ?? []).map((link) => link.href),
    ]);
    expect(
      nav.filter((h) => !known.has(h) && !h.startsWith("/cuisines/")),
    ).toEqual([]);
  });
});
