import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { normalizeDiets } from "@/constants/diets";
import { homeSectionsSchema } from "@/constants/homeSections";
import {
  LANDING_PAGE_SLUGS,
  pageSectionsSchema,
} from "@/constants/pageSections";
import { convertIngredient, parseRecipeContent } from "@/utils";
import {
  matchIngredientLine,
  matchRecipeIngredients,
} from "@/utils/matchRecipeIngredients";

import { MORE_ARTICLES, PAGES } from "./articles";
import { ARTICLES, CATEGORIES, CUISINES, RECIPES } from "./data";
import { DIETS_BY_SLUG } from "./diets";
import { hasSeedImage } from "./images";
import uploaded from "./images.json";
import { MENUS } from "./menus";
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

  it("gives every recipe a prep and cook time within its total", () => {
    const invalid = [...RECIPES, ...ALL_MORE_RECIPES].filter(
      ({ time, prepTime, cookTime }) =>
        !(prepTime > 0 && cookTime >= 0 && prepTime + cookTime <= time),
    );
    expect(invalid.map(({ slug }) => slug)).toEqual([]);
  });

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

  it("has diet labels for every recipe, with vegan implying the rest", () => {
    expect(Object.keys(DIETS_BY_SLUG).sort()).toEqual(
      [...RECIPES, ...MORE_RECIPES].map(({ slug }) => slug).sort(),
    );
    for (const diets of Object.values(DIETS_BY_SLUG))
      expect(diets).toEqual(normalizeDiets(diets));
  });

  it("migrates the same diet labels it seeds", () => {
    const sql = readFileSync(
      new URL("../0041_diet_labels.sql", import.meta.url),
      "utf8",
    );
    expect(
      [...sql.matchAll(/\('([\w-]+)', '\{(.+)\}'\)/g)].map(
        ([, slug, diets]) => [slug, diets!.split(",")],
      ),
    ).toEqual(Object.entries(DIETS_BY_SLUG).filter(([, d]) => d.length));
  });

  it("recognises an ingredient in every line", () => {
    const unmatched = [...RECIPES, ...MORE_RECIPES]
      .flatMap(({ content }) => parseRecipeContent(content).ingredients)
      .filter((line) => matchIngredientLine(line).length === 0);
    expect(unmatched).toEqual(["100 ml pickling brine from the jar"]);
  });

  // A failure here means recipes already in production need new links too:
  // write them with bun db:ingredient-links in a new migration
  it("migrates the same ingredient links that saving a recipe creates", () => {
    const sql = readFileSync(
      new URL("../0046_ingredient_links.sql", import.meta.url),
      "utf8",
    );
    const toList = (slugs: string) => slugs.split(",").filter(Boolean);
    const migrated = [
      ...sql.matchAll(/\('([\w-]+)', '\{(.*)\}', '\{(.*)\}'\)/g),
    ].map(([, slug, main, other]) => [slug, toList(main!), toList(other!)]);
    const matched = [...RECIPES, ...MORE_RECIPES].map((recipe) => {
      const links = matchRecipeIngredients(recipe);
      const slugs = (main: boolean) =>
        links
          .filter((link) => link.main === main)
          .map(({ ingredient }) => ingredient);
      return [recipe.slug, slugs(true), slugs(false)];
    });
    expect(migrated).toEqual(matched);
  });

  it("has a budget on every recipe", () => {
    const missing = [...RECIPES, ...ALL_MORE_RECIPES].filter(
      ({ budget }) => !["cheap", "medium", "pricey"].includes(budget),
    );
    expect(missing.map(({ slug }) => slug)).toEqual([]);
  });

  it("builds menus from seeded recipes, using one of their photos", () => {
    const slugs = [...RECIPES, ...MORE_RECIPES].map(({ slug }) => slug);
    for (const { recipes, cover } of MENUS) {
      const menuSlugs = recipes.map(([slug]) => slug);
      expect(slugs).toEqual(expect.arrayContaining(menuSlugs));
      expect(menuSlugs).toContain(cover);
    }
  });

  it("migrates the same menus it seeds", () => {
    const name = readdirSync(new URL("../", import.meta.url)).find((file) =>
      file.endsWith("_set_menus.sql"),
    );
    const sql = readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
    for (const { title, slug, description, cover, recipes } of MENUS) {
      expect(sql).toContain(
        `('${title}', '${slug}', '${description.replaceAll("'", "''")}', '${cover}')`,
      );
      expect(
        [
          ...sql.matchAll(
            new RegExp(`\\('${slug}', '([\\w-]+)', '(\\w+)', (\\d+)\\)`, "g"),
          ),
        ].map(([, recipe, course, position]) => [
          recipe,
          course,
          Number(position),
        ]),
      ).toEqual(recipes.map(([recipe, course], i) => [recipe, course, i]));
    }
  });

  it("keeps the landing pages out of the articles", () => {
    expect(PAGES.map(({ slug }) => slug)).toEqual(LANDING_PAGE_SLUGS);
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
      "/ingredients",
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
