import { unstable_cache as next_cache } from "next/cache";
import { cache } from "react";

import { CACHE_TAGS } from "@/lib/cacheTags";
import { staticPageTypeEnum } from "@/server/db/schema";
import { api } from "@/trpc/server";

/**
 * Upper bound on staleness. Every mutation of the cached data invalidates the matching tags through
 * `revalidateContent` in `@/server/revalidate`, so this is only a safety net.
 */
const REVALIDATE_TIME = 3600;

const { recipes, articles, categories, cuisines } = CACHE_TAGS;

export const getSeo = cache(
  (type: (typeof staticPageTypeEnum.enumValues)[number]) =>
    next_cache(() => api.public.seo.getSeo(type), [`seo-${type}`], {
      revalidate: REVALIDATE_TIME,
      tags: [CACHE_TAGS.seo],
    })(),
);

export const getNavigation = cache(
  next_cache(() => api.public.navigation.getNavigation(), ["navigation"], {
    revalidate: REVALIDATE_TIME,
    tags: [CACHE_TAGS.navigation],
  }),
);

export const getHomeSections = cache(
  next_cache(() => api.public.home.getSections(), ["home-page-config"], {
    revalidate: REVALIDATE_TIME,
    tags: [CACHE_TAGS.home],
  }),
);

export const getRecipe = cache((slug: string) =>
  next_cache(
    () => api.public.recipe.getRecipeBySlug(slug),
    [`${slug}-recipe`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [CACHE_TAGS.recipe(slug)],
    },
  )(),
);

export const getArticle = cache((slug: string) =>
  next_cache(() => api.public.article.getArticle(slug), [`${slug}-article`], {
    revalidate: REVALIDATE_TIME,
    tags: [CACHE_TAGS.article(slug)],
  })(),
);

export const getTotalArticlesCount = cache(
  next_cache(
    () => api.public.article.getTotalArticlesCount(),
    ["articles-count"],
    {
      revalidate: REVALIDATE_TIME,
      tags: [articles],
    },
  ),
);

// `unstable_cache` round-trips through JSON, which turns `createdAt` into a string
export const getLatestArticles = cache((limit: number, excludeSlug?: string) =>
  next_cache(
    () => api.public.article.getLatestArticles({ limit, excludeSlug }),
    [`latest-articles-${limit}`, excludeSlug ?? ""],
    {
      revalidate: REVALIDATE_TIME,
      tags: [articles],
    },
  )().then((latest) =>
    latest.map((article) => ({
      ...article,
      createdAt: new Date(article.createdAt),
    })),
  ),
);

export const SUGGESTED_RECIPES_COUNT = 6;

// The cached random set is shared by every recipe page, so it carries one spare
// for the page to drop its own recipe and still show a full list.
export const getSuggestedRecipes = cache((key: string) =>
  next_cache(
    () => api.public.recipe.getRandomRecipes(SUGGESTED_RECIPES_COUNT + 1),
    [key],
    { revalidate: REVALIDATE_TIME, tags: [recipes] },
  )(),
);

export const getRecipesByCuisine = cache((slug: string) =>
  next_cache(
    () => api.public.recipe.getRecipesByCuisine({ slug, limit: 6 }),
    [`${slug}-recipes`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes, CACHE_TAGS.cuisine(slug)],
    },
  )(),
);

export const getRecipesByCategory = cache((slug: string) =>
  next_cache(
    () => api.public.recipe.getRecipesByCategory({ slug, limit: 6 }),
    [`${slug}-recipes`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes, CACHE_TAGS.category(slug)],
    },
  )(),
);

export const getCategory = cache((slug: string) =>
  next_cache(
    () => api.public.category.getCategoryBySlug(slug),
    [`${slug}-category`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [CACHE_TAGS.category(slug)],
    },
  )(),
);

export const getCuisine = cache((slug: string) =>
  next_cache(
    () => api.public.cuisine.getCuisineBySlug(slug),
    [`${slug}-cuisine`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [CACHE_TAGS.cuisine(slug)],
    },
  )(),
);

export const getTotalRecipesCount = cache(
  next_cache(
    () => api.public.recipe.getTotalRecipesCount(),
    ["recipes-count"],
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes],
    },
  ),
);

export const getCategoryRecipesCount = cache((slug: string) =>
  next_cache(
    () => api.public.recipe.getRecipesByCategoryCount(slug),
    [`${slug}-category-recipes-count`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes, CACHE_TAGS.category(slug)],
    },
  )(),
);

export const getCuisineRecipesCount = cache((slug: string) =>
  next_cache(
    () => api.public.recipe.getRecipesByCuisineCount(slug),
    [`${slug}-cuisine-recipes-count`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes, CACHE_TAGS.cuisine(slug)],
    },
  )(),
);

export const getCategories = cache(
  next_cache(() => api.public.category.getCategories(), ["categories"], {
    revalidate: REVALIDATE_TIME,
    tags: [categories],
  }),
);

export const getCuisines = cache(
  next_cache(() => api.public.cuisine.getCuisines(), ["cuisines"], {
    revalidate: REVALIDATE_TIME,
    tags: [cuisines],
  }),
);

export const getAlsoViewedRecipes = cache((recipeId: number, slug: string) =>
  next_cache(
    () => api.public.recipe.getAlsoViewed(recipeId),
    [`${recipeId}-also-viewed`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes, CACHE_TAGS.recipe(slug)],
    },
  )(),
);

type RecipesPage = Awaited<
  ReturnType<typeof api.public.recipe.getInfiniteAllRecipes>
>;

// `unstable_cache` round-trips through JSON, which turns `createdAt` into a string
const reviveRecipesPage = (page: RecipesPage): RecipesPage => ({
  ...page,
  recipes: page.recipes.map((recipe) => ({
    ...recipe,
    createdAt: new Date(recipe.createdAt),
  })),
});

export type RecipeSortBy = "createdAt" | "title";

export const getFirstAllRecipesPage = cache((sortBy: RecipeSortBy) =>
  next_cache(
    () => api.public.recipe.getInfiniteAllRecipes({ sortBy }),
    [`all-recipes-first-page-${sortBy}`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes, categories],
    },
  )().then(reviveRecipesPage),
);

export const getFirstCategoryRecipesPage = cache(
  (slug: string, sortBy: RecipeSortBy) =>
    next_cache(
      () => api.public.recipe.getInfiniteRecipesByCategory({ slug, sortBy }),
      [`${slug}-category-recipes-first-page-${sortBy}`],
      {
        revalidate: REVALIDATE_TIME,
        tags: [recipes, CACHE_TAGS.category(slug)],
      },
    )().then(reviveRecipesPage),
);

export const getFirstCuisineRecipesPage = cache(
  (slug: string, sortBy: RecipeSortBy) =>
    next_cache(
      () => api.public.recipe.getInfiniteRecipesByCuisine({ slug, sortBy }),
      [`${slug}-cuisine-recipes-first-page-${sortBy}`],
      {
        revalidate: REVALIDATE_TIME,
        tags: [recipes, CACHE_TAGS.cuisine(slug)],
      },
    )().then(reviveRecipesPage),
);

type ArticlesPage = Awaited<
  ReturnType<typeof api.public.article.getInfiniteArticles>
>;

export const getFirstArticlesPage = cache(() =>
  next_cache(
    () => api.public.article.getInfiniteArticles({ sortBy: "createdAt" }),
    ["articles-first-page"],
    {
      revalidate: REVALIDATE_TIME,
      tags: [articles],
    },
  )().then(
    (page): ArticlesPage => ({
      ...page,
      articles: page.articles.map((article) => ({
        ...article,
        createdAt: new Date(article.createdAt),
        publishedAt: article.publishedAt && new Date(article.publishedAt),
      })),
    }),
  ),
);

type RecipesForSectionInput = Parameters<
  typeof api.public.recipe.getRecipesForSection
>[0];

// Keyed per section so two "random" sections with the same input don't share one cached pick
export const getRecipesForSection = cache(
  (sectionId: string, input: RecipesForSectionInput) =>
    next_cache(
      () => api.public.recipe.getRecipesForSection(input),
      [`${sectionId}-recipes-section`, JSON.stringify(input)],
      {
        revalidate: REVALIDATE_TIME,
        tags: [recipes],
      },
    )().then((sectionRecipes) =>
      sectionRecipes.map((recipe) => ({
        ...recipe,
        publishedAt: recipe.publishedAt && new Date(recipe.publishedAt),
      })),
    ),
);

type ArticlesForSectionInput = Parameters<
  typeof api.public.article.getArticlesForSection
>[0];

export const getArticlesForSection = cache(
  (sectionId: string, input: ArticlesForSectionInput) =>
    next_cache(
      () => api.public.article.getArticlesForSection(input),
      [`${sectionId}-articles-section`, JSON.stringify(input)],
      {
        revalidate: REVALIDATE_TIME,
        tags: [articles],
      },
    )().then((sectionArticles) =>
      sectionArticles.map((article) => ({
        ...article,
        createdAt: new Date(article.createdAt),
      })),
    ),
);

type DatedSlug = {
  slug: string;
  updatedAt: Date | null;
  publishedAt: Date | null;
};

const reviveDatedSlug = (item: DatedSlug): DatedSlug => ({
  slug: item.slug,
  updatedAt: item.updatedAt && new Date(item.updatedAt),
  publishedAt: item.publishedAt && new Date(item.publishedAt),
});

export const getSitemapSlugs = cache(() =>
  next_cache(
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
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes, categories, cuisines, articles],
    },
  )().then((slugs) => ({
    ...slugs,
    recipesSlugs: slugs.recipesSlugs.map(reviveDatedSlug),
    articlesSlugs: slugs.articlesSlugs.map(reviveDatedSlug),
  })),
);
