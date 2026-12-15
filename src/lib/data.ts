import { unstable_cache as next_cache } from "next/cache";
import { cache } from "react";

import { CACHE_TAGS } from "@/lib/cacheTags";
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

export const getSeo = cache(
  (type: (typeof staticPageTypeEnum.enumValues)[number]) =>
    cached(
      () => api.public.seo.getSeo(type),
      [`seo-${type}`],
      [CACHE_TAGS.seo],
    )(),
);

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

export const getRecipe = cache((slug: string) =>
  cached(
    () => api.public.recipe.getRecipeBySlug(slug),
    [`${slug}-recipe`],
    [CACHE_TAGS.recipe(slug)],
  )(),
);

export const getArticle = cache((slug: string) =>
  cached(
    () => api.public.article.getArticle(slug),
    [`${slug}-article`],
    [CACHE_TAGS.article(slug)],
  )(),
);

export const getTotalArticlesCount = cache(
  cached(
    () => api.public.article.getTotalArticlesCount(),
    ["articles-count"],
    [articles],
  ),
);

export const getLatestArticles = cache((limit: number, excludeSlug?: string) =>
  cached(
    () => api.public.article.getLatestArticles({ limit, excludeSlug }),
    [`latest-articles-${limit}`, excludeSlug ?? ""],
    [articles],
  )(),
);

export const SUGGESTED_RECIPES_COUNT = 6;

// The cached random set is shared by every recipe page, so it carries one spare
// for the page to drop its own recipe and still show a full list.
export const getSuggestedRecipes = cache((key: string) =>
  cached(
    () => api.public.recipe.getRandomRecipes(SUGGESTED_RECIPES_COUNT + 1),
    [key],
    [recipes],
  )(),
);

export const getRecipesByCuisine = cache((slug: string) =>
  cached(
    () => api.public.recipe.getRecipesByCuisine({ slug, limit: 6 }),
    [`${slug}-recipes`],
    [recipes, CACHE_TAGS.cuisine(slug)],
  )(),
);

export const getRecipesByCategory = cache((slug: string) =>
  cached(
    () => api.public.recipe.getRecipesByCategory({ slug, limit: 6 }),
    [`${slug}-recipes`],
    [recipes, CACHE_TAGS.category(slug)],
  )(),
);

export const getCategory = cache((slug: string) =>
  cached(
    () => api.public.category.getCategoryBySlug(slug),
    [`${slug}-category`],
    [CACHE_TAGS.category(slug)],
  )(),
);

export const getCuisine = cache((slug: string) =>
  cached(
    () => api.public.cuisine.getCuisineBySlug(slug),
    [`${slug}-cuisine`],
    [CACHE_TAGS.cuisine(slug)],
  )(),
);

export const getTotalRecipesCount = cache(
  cached(
    () => api.public.recipe.getTotalRecipesCount(),
    ["recipes-count"],
    [recipes],
  ),
);

export const getCategoryRecipesCount = cache((slug: string) =>
  cached(
    () => api.public.recipe.getRecipesByCategoryCount(slug),
    [`${slug}-category-recipes-count`],
    [recipes, CACHE_TAGS.category(slug)],
  )(),
);

export const getCuisineRecipesCount = cache((slug: string) =>
  cached(
    () => api.public.recipe.getRecipesByCuisineCount(slug),
    [`${slug}-cuisine-recipes-count`],
    [recipes, CACHE_TAGS.cuisine(slug)],
  )(),
);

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

export const getAlsoViewedRecipes = cache((recipeId: number, slug: string) =>
  cached(
    () => api.public.recipe.getAlsoViewed(recipeId),
    [`${recipeId}-also-viewed`],
    [recipes, CACHE_TAGS.recipe(slug)],
  )(),
);

export type RecipeSortBy = "createdAt" | "title";

export const getFirstAllRecipesPage = cache((sortBy: RecipeSortBy) =>
  cached(
    () => api.public.recipe.getInfiniteAllRecipes({ sortBy }),
    [`all-recipes-first-page-${sortBy}`],
    [recipes, categories],
  )(),
);

export const getFirstCategoryRecipesPage = cache(
  (slug: string, sortBy: RecipeSortBy) =>
    cached(
      () => api.public.recipe.getInfiniteRecipesByCategory({ slug, sortBy }),
      [`${slug}-category-recipes-first-page-${sortBy}`],
      [recipes, CACHE_TAGS.category(slug)],
    )(),
);

export const getFirstCuisineRecipesPage = cache(
  (slug: string, sortBy: RecipeSortBy) =>
    cached(
      () => api.public.recipe.getInfiniteRecipesByCuisine({ slug, sortBy }),
      [`${slug}-cuisine-recipes-first-page-${sortBy}`],
      [recipes, CACHE_TAGS.cuisine(slug)],
    )(),
);

export const getFirstArticlesPage = cache(() =>
  cached(
    () => api.public.article.getInfiniteArticles({ sortBy: "createdAt" }),
    ["articles-first-page"],
    [articles],
  )(),
);

type RecipesForSectionInput = Parameters<
  typeof api.public.recipe.getRecipesForSection
>[0];

// Keyed per section so two "random" sections with the same input don't share one cached pick
export const getRecipesForSection = cache(
  (sectionId: string, input: RecipesForSectionInput) =>
    cached(
      () => api.public.recipe.getRecipesForSection(input),
      [`${sectionId}-recipes-section`, JSON.stringify(input)],
      [recipes],
    )(),
);

type ArticlesForSectionInput = Parameters<
  typeof api.public.article.getArticlesForSection
>[0];

export const getArticlesForSection = cache(
  (sectionId: string, input: ArticlesForSectionInput) =>
    cached(
      () => api.public.article.getArticlesForSection(input),
      [`${sectionId}-articles-section`, JSON.stringify(input)],
      [articles],
    )(),
);

export const getSitemapSlugs = cache(() =>
  cached(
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
  )(),
);
