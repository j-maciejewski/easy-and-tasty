import type { Metadata } from "next";
import { unstable_cache as next_cache } from "next/cache";
import { cache } from "react";

import { APP_DESCRIPTION } from "@/consts";
import { CACHE_TAGS } from "@/lib/cacheTags";
import { parseMetadata } from "@/lib/metadata";
import { reviveDates } from "@/lib/reviveDates";
import { staticPageTypeEnum } from "@/server/db/schema";
import { api } from "@/trpc/server";

/**
 * Upper bound on staleness. Every mutation of the cached data invalidates the matching tags through
 * `revalidateContent` in `@/server/revalidate`, so this is only a safety net.
 */
const REVALIDATE_TIME = 3600;

const { recipes, articles, categories, cuisines } = CACHE_TAGS;

/**
 * `unstable_cache` with the result's Dates restored. A cache hit is JSON-parsed, so without
 * `reviveDates` its timestamps would be strings while the type still says `Date`.
 */
const cached = <T>(
  fn: () => Promise<T>,
  keyParts: string[],
  tags: string[],
): (() => Promise<T>) => {
  const cachedFn = next_cache(fn, keyParts, {
    revalidate: REVALIDATE_TIME,
    tags,
  });
  return () => cachedFn().then(reviveDates);
};

/** {@link cached} for queries with arguments, memoized per request by React `cache` */
const cachedBy = <A extends unknown[], T>(
  build: (
    ...args: A
  ) => [fn: () => Promise<T>, keyParts: string[], tags: string[]],
) => cache((...args: A) => cached(...build(...args))());

type StaticPageType = (typeof staticPageTypeEnum.enumValues)[number];

const getSeo = cachedBy((type: StaticPageType) => [
  () => api.public.seo.getSeo(type),
  [`seo-${type}`],
  [CACHE_TAGS.seo],
]);

/** Metadata for a static page, from its editable SEO entry when one exists */
export async function getSeoMetadata(
  type: StaticPageType,
  fallbackTitle: string,
  slug: string,
): Promise<Metadata> {
  const seo = await getSeo(type);

  if (!seo) return parseMetadata(fallbackTitle, APP_DESCRIPTION, slug);

  return parseMetadata(
    seo.title ?? fallbackTitle,
    seo.description,
    slug,
    seo.image,
  );
}

export const getNavigation = cache(
  cached(
    () => api.public.navigation.getNavigation(),
    ["navigation"],
    [CACHE_TAGS.navigation],
  ),
);

export const getHomeSections = cache(
  cached(
    () => api.public.home.getSections(),
    ["home-page-config"],
    [CACHE_TAGS.home],
  ),
);

export const getRecipe = cachedBy((slug: string) => [
  () => api.public.recipe.getRecipeBySlug(slug),
  [`${slug}-recipe`],
  [CACHE_TAGS.recipe(slug)],
]);

// The router matches lowercase slugs, so key and tag must too or unpublish
// can't expire entries cached under a mixed-case URL.
export const getArticle = cachedBy((rawSlug: string) => {
  const slug = rawSlug.toLowerCase();

  return [
    () => api.public.article.getArticle(slug),
    [`${slug}-article`],
    [CACHE_TAGS.article(slug)],
  ];
});

export const getTotalArticlesCount = cache(
  cached(
    () => api.public.article.getTotalArticlesCount(),
    ["articles-count"],
    [articles],
  ),
);

export const getLatestArticles = cachedBy(
  (limit: number, excludeSlug?: string) => [
    () => api.public.article.getLatestArticles({ limit, excludeSlug }),
    [`latest-articles-${limit}`, excludeSlug ?? ""],
    [articles],
  ],
);

export const SUGGESTED_RECIPES_COUNT = 6;

// The cached random set is shared by every recipe page, so it carries one spare
// for the page to drop its own recipe and still show a full list.
export const getSuggestedRecipes = cachedBy((key: string) => [
  () => api.public.recipe.getRandomRecipes(SUGGESTED_RECIPES_COUNT + 1),
  [key],
  [recipes],
]);

export const getRecipesByCuisine = cachedBy((slug: string) => [
  () => api.public.recipe.getRecipesByCuisine({ slug, limit: 6 }),
  [`${slug}-recipes`],
  [recipes, CACHE_TAGS.cuisine(slug)],
]);

export const getRecipesByCategory = cachedBy((slug: string) => [
  () => api.public.recipe.getRecipesByCategory({ slug, limit: 6 }),
  [`${slug}-recipes`],
  [recipes, CACHE_TAGS.category(slug)],
]);

export const getCategory = cachedBy((slug: string) => [
  () => api.public.category.getCategoryBySlug(slug),
  [`${slug}-category`],
  [CACHE_TAGS.category(slug)],
]);

export const getCuisine = cachedBy((slug: string) => [
  () => api.public.cuisine.getCuisineBySlug(slug),
  [`${slug}-cuisine`],
  [CACHE_TAGS.cuisine(slug)],
]);

export const getTotalRecipesCount = cache(
  cached(
    () => api.public.recipe.getTotalRecipesCount(),
    ["recipes-count"],
    [recipes],
  ),
);

export const getCategoryRecipesCount = cachedBy((slug: string) => [
  () => api.public.recipe.getRecipesByCategoryCount(slug),
  [`${slug}-category-recipes-count`],
  [recipes, CACHE_TAGS.category(slug)],
]);

export const getCuisineRecipesCount = cachedBy((slug: string) => [
  () => api.public.recipe.getRecipesByCuisineCount(slug),
  [`${slug}-cuisine-recipes-count`],
  [recipes, CACHE_TAGS.cuisine(slug)],
]);

export const getCategories = cache(
  cached(
    () => api.public.category.getCategories(),
    ["categories"],
    [categories],
  ),
);

export const getCuisines = cache(
  cached(() => api.public.cuisine.getCuisines(), ["cuisines"], [cuisines]),
);

export const getAlsoViewedRecipes = cachedBy(
  (recipeId: number, slug: string) => [
    () => api.public.recipe.getAlsoViewed(recipeId),
    [`${recipeId}-also-viewed`],
    [recipes, CACHE_TAGS.recipe(slug)],
  ],
);

type RecipeSortBy = "createdAt" | "title";

export const getFirstAllRecipesPage = cachedBy((sortBy: RecipeSortBy) => [
  () => api.public.recipe.getInfiniteAllRecipes({ sortBy }),
  [`all-recipes-first-page-${sortBy}`],
  [recipes, categories],
]);

export const getFirstCategoryRecipesPage = cachedBy(
  (slug: string, sortBy: RecipeSortBy) => [
    () => api.public.recipe.getInfiniteRecipesByCategory({ slug, sortBy }),
    [`${slug}-category-recipes-first-page-${sortBy}`],
    [recipes, CACHE_TAGS.category(slug)],
  ],
);

export const getFirstCuisineRecipesPage = cachedBy(
  (slug: string, sortBy: RecipeSortBy) => [
    () => api.public.recipe.getInfiniteRecipesByCuisine({ slug, sortBy }),
    [`${slug}-cuisine-recipes-first-page-${sortBy}`],
    [recipes, CACHE_TAGS.cuisine(slug)],
  ],
);

export const getFirstArticlesPage = cachedBy(() => [
  () => api.public.article.getInfiniteArticles({ sortBy: "createdAt" }),
  ["articles-first-page"],
  [articles],
]);

type RecipesForSectionInput = Parameters<
  typeof api.public.recipe.getRecipesForSection
>[0];

// Keyed per section so two "random" sections with the same input don't share one cached pick
export const getRecipesForSection = cachedBy(
  (sectionId: string, input: RecipesForSectionInput) => [
    () => api.public.recipe.getRecipesForSection(input),
    [`${sectionId}-recipes-section`, JSON.stringify(input)],
    [recipes],
  ],
);

type ArticlesForSectionInput = Parameters<
  typeof api.public.article.getArticlesForSection
>[0];

export const getArticlesForSection = cachedBy(
  (sectionId: string, input: ArticlesForSectionInput) => [
    () => api.public.article.getArticlesForSection(input),
    [`${sectionId}-articles-section`, JSON.stringify(input)],
    [articles],
  ],
);

export const getSitemapSlugs = cachedBy(() => [
  async () => {
    const [recipesSlugs, categoriesSlugs, cuisinesSlugs, articlesSlugs] =
      await Promise.all([
        api.public.recipe.getRecipesSlugs(),
        api.public.category.getCategoriesSlugs(),
        api.public.cuisine.getCuisinesSlugs(),
        api.public.article.getArticlesSlugs(),
      ]);

    return { recipesSlugs, categoriesSlugs, cuisinesSlugs, articlesSlugs };
  },
  ["sitemap-slugs"],
  [recipes, categories, cuisines, articles],
]);
