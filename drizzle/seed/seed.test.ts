import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { homeSectionsSchema } from "@/constants/homeSections";
import { pageSectionsSchema } from "@/constants/pageSections";
import { convertIngredient, parseRecipeContent } from "@/utils";

import { MORE_ARTICLES, PAGES } from "./articles";
import { ARTICLES, CATEGORIES, CUISINES, RECIPES } from "./data";
import { hasSeedImage } from "./images";
import uploaded from "./images.json";
import { ALL_MORE_RECIPES, MORE_RECIPES } from "./recipes";
import { HOME_SECTIONS, NAVIGATION } from "./site";

const articles = [...PAGES, ...ARTICLES, ...MORE_ARTICLES];
const seedImages = readdirSync(new URL("mock/", import.meta.url), {
  recursive: true,
  encoding: "utf8",
}).filter((path) => path.includes("."));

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

  it("writes ingredients in metric units that convert to US ones", () => {
    const metric = /\d\s?(?:g|kg|ml|litres?)\b/;
    const packSize =
      /\b(?:tins?|cans?|jars?|sachets?|packs?|bottles?)\b|saffron/;
    for (const { slug, content } of [...RECIPES, ...MORE_RECIPES]) {
      for (const line of parseRecipeContent(content).ingredients) {
        expect(convertIngredient(line, "metric"), slug).toBe(line);
        if (!packSize.test(line)) {
          expect(convertIngredient(line, "us"), slug).not.toMatch(metric);
        }
      }
    }
  });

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

  it("has every image file uploaded, and a file for every upload", () => {
    expect(seedImages.filter((path) => !hasSeedImage(path))).toEqual([]);
    expect(
      Object.keys(uploaded).filter((path) => !seedImages.includes(path)),
    ).toEqual([]);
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
