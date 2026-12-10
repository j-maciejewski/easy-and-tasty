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
      tags: [recipes, CACHE_TAGS.recipe(slug), categories, cuisines],
    },
  )(),
);

export const getArticle = cache((slug: string) =>
  next_cache(() => api.public.article.getArticle(slug), [`${slug}-article`], {
    revalidate: REVALIDATE_TIME,
    tags: [articles, CACHE_TAGS.article(slug)],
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

export const getSuggestedRecipes = cache((key: string) =>
  next_cache(() => api.public.recipe.getRandomRecipes(6), [key], {
    revalidate: REVALIDATE_TIME,
    tags: [recipes],
  })(),
);

export const getRecipesByCuisine = cache((slug: string) =>
  next_cache(
    () => api.public.recipe.getRecipesByCuisine({ slug, limit: 6 }),
    [`${slug}-recipes`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes, cuisines],
    },
  )(),
);

export const getRecipesByCategory = cache((slug: string) =>
  next_cache(
    () => api.public.recipe.getRecipesByCategory({ slug, limit: 6 }),
    [`${slug}-recipes`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes, categories],
    },
  )(),
);

export const getCategory = cache((slug: string) =>
  next_cache(
    () => api.public.category.getCategoryBySlug(slug),
    [`${slug}-category`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [categories],
    },
  )(),
);

export const getCuisine = cache((slug: string) =>
  next_cache(
    () => api.public.cuisine.getCuisineBySlug(slug),
    [`${slug}-cuisine`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [cuisines],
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
      tags: [recipes, categories],
    },
  )(),
);

export const getCuisineRecipesCount = cache((slug: string) =>
  next_cache(
    () => api.public.recipe.getRecipesByCuisineCount(slug),
    [`${slug}-cuisine-recipes-count`],
    {
      revalidate: REVALIDATE_TIME,
      tags: [recipes, cuisines],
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
