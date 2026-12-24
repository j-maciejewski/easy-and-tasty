import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { MIN_INGREDIENT_RECIPES } from "@/constants/ingredients";
import { APP_DESCRIPTION } from "@/constants/site";
import { CACHE_TAGS } from "@/lib/cacheTags";
import { parseMetadata } from "@/lib/metadata";
import { staticPageTypeEnum } from "@/server/db/schema";
import { api } from "@/trpc/server";

// `use cache: remote`, not plain `use cache`: on Vercel the remote handler is shared by every
// serverless instance, while the default in-memory one would re-query the database per instance.
// Arguments form the cache key. Mutations expire the tags through `revalidateContent`
// (`@/server/revalidate`); the `content` cacheLife profile in next.config.js is only a safety net.
const tagged = (...tags: string[]) => {
  cacheLife("content");
  cacheTag(...tags);
};

const { recipes, articles, categories, cuisines, menus } = CACHE_TAGS;

type StaticPageType = (typeof staticPageTypeEnum.enumValues)[number];

async function getSeo(type: StaticPageType) {
  "use cache: remote";
  tagged(CACHE_TAGS.seo);
  return api.public.seo.getSeo(type);
}

/** Metadata for a static page, from its editable SEO entry when one exists */
export async function getSeoMetadata(
  type: StaticPageType,
  fallbackTitle: string,
  slug: string,
  fallbackDescription = APP_DESCRIPTION,
): Promise<Metadata> {
  const seo = await getSeo(type);

  if (!seo) return parseMetadata(fallbackTitle, fallbackDescription, slug);

  return parseMetadata(
    seo.title ?? fallbackTitle,
    seo.description,
    slug,
    seo.image,
  );
}

export async function getNavigation() {
  "use cache: remote";
  tagged(CACHE_TAGS.navigation);
  return api.public.navigation.getNavigation();
}

export async function getHomeSections() {
  "use cache: remote";
  tagged(CACHE_TAGS.home);
  return api.public.home.getSections();
}

export async function getRecipe(slug: string) {
  "use cache: remote";
  tagged(CACHE_TAGS.recipe(slug));
  return api.public.recipe.getRecipeBySlug(slug);
}

async function getArticleBySlug(slug: string) {
  "use cache: remote";
  tagged(CACHE_TAGS.article(slug));
  return api.public.article.getArticle(slug);
}

// The router matches lowercase slugs, so key and tag must too or unpublish
// can't expire entries cached under a mixed-case URL.
export const getArticle = (slug: string) =>
  getArticleBySlug(slug.toLowerCase());

export async function getTotalArticlesCount() {
  "use cache: remote";
  tagged(articles);
  return api.public.article.getTotalArticlesCount();
}

export async function getLatestArticles(limit: number, excludeSlug?: string) {
  "use cache: remote";
  tagged(articles);
  return api.public.article.getLatestArticles({ limit, excludeSlug });
}

// One entry for all recipe pages: an article edit can add or drop a mention of any recipe,
// so each of them depends on every article anyway.
async function getRecipeMentions() {
  "use cache: remote";
  tagged(articles);
  return api.public.article.getRecipeMentions();
}

/** The newest articles that link to a recipe or picked it by hand */
export async function getArticlesFeaturing(recipe: {
  id: number;
  slug: string;
}) {
  return (await getRecipeMentions())
    .filter(
      ({ recipeIds, recipeSlugs }) =>
        recipeIds.includes(recipe.id) || recipeSlugs.includes(recipe.slug),
    )
    .slice(0, 4);
}

export const SUGGESTED_RECIPES_COUNT = 6;

// The cached random set is shared by every recipe page, so it carries one spare
// for the page to drop its own recipe and still show a full list.
export async function getSuggestedRecipes() {
  "use cache: remote";
  tagged(CACHE_TAGS.suggestedRecipes);
  return api.public.recipe.getRandomRecipes(SUGGESTED_RECIPES_COUNT + 1);
}

export async function getRecipesByCuisine(slug: string) {
  "use cache: remote";
  tagged(recipes, CACHE_TAGS.cuisine(slug));
  return (
    await api.public.recipe.getInfiniteRecipesByCuisine({ slug, limit: 6 })
  ).recipes;
}

export async function getRecipesByCategory(slug: string) {
  "use cache: remote";
  tagged(recipes, CACHE_TAGS.category(slug));
  return (
    await api.public.recipe.getInfiniteRecipesByCategory({ slug, limit: 6 })
  ).recipes;
}

export async function getCategory(slug: string) {
  "use cache: remote";
  tagged(CACHE_TAGS.category(slug));
  return api.public.category.getCategoryBySlug(slug);
}

export async function getCuisine(slug: string) {
  "use cache: remote";
  tagged(CACHE_TAGS.cuisine(slug));
  return api.public.cuisine.getCuisineBySlug(slug);
}

// Menus also carry the `recipes` tag: editing or unpublishing a recipe changes what they show.
export async function getMenus() {
  "use cache: remote";
  tagged(menus, recipes);
  return api.public.menu.getMenus();
}

export async function getMenu(slug: string) {
  "use cache: remote";
  tagged(recipes, CACHE_TAGS.menu(slug));
  return api.public.menu.getMenuBySlug(slug);
}

/** `since` should be rounded (e.g. to the hour) so callers share cache entries */
export async function getRecipesPublishedSince(since: string) {
  "use cache: remote";
  tagged(recipes);
  return api.public.recipe.getRecipesPublishedSince(since);
}

export async function getTotalRecipesCount() {
  "use cache: remote";
  tagged(recipes);
  return api.public.recipe.getTotalRecipesCount();
}

export async function getCategoryRecipesCount(slug: string) {
  "use cache: remote";
  tagged(recipes, CACHE_TAGS.category(slug));
  return api.public.recipe.getTotalRecipesCount({
    list: { type: "category", slug },
  });
}

export async function getCuisineRecipesCount(slug: string) {
  "use cache: remote";
  tagged(recipes, CACHE_TAGS.cuisine(slug));
  return api.public.recipe.getTotalRecipesCount({
    list: { type: "cuisine", slug },
  });
}

export async function getCategories() {
  "use cache: remote";
  tagged(categories);
  return api.public.category.getCategories();
}

export async function getCuisines() {
  "use cache: remote";
  tagged(cuisines);
  return api.public.cuisine.getCuisines();
}

async function getIngredients() {
  "use cache: remote";
  tagged(recipes);
  return api.public.recipe.getIngredients();
}

/** Ingredients with enough recipes to be listed */
export const getListedIngredients = async () =>
  (await getIngredients()).filter(
    ({ recipesCount }) => recipesCount >= MIN_INGREDIENT_RECIPES,
  );

export const getIngredient = async (slug: string) =>
  (await getIngredients()).find((ingredient) => ingredient.slug === slug);

export const getIngredientRecipesCount = async (slug: string) =>
  (await getIngredient(slug))?.recipesCount ?? 0;

export async function getAlsoViewedRecipes(recipeId: number, slug: string) {
  "use cache: remote";
  tagged(
    CACHE_TAGS.suggestedRecipes,
    CACHE_TAGS.viewStats,
    CACHE_TAGS.recipe(slug),
  );
  return api.public.recipe.getAlsoViewed(recipeId);
}

export async function getFirstAllRecipesPage() {
  "use cache: remote";
  tagged(recipes);
  return api.public.recipe.getInfiniteAllRecipes({ sortBy: "createdAt" });
}

export async function getFirstCategoryRecipesPage(slug: string) {
  "use cache: remote";
  tagged(recipes, CACHE_TAGS.category(slug));
  return api.public.recipe.getInfiniteRecipesByCategory({
    slug,
    sortBy: "createdAt",
  });
}

export async function getFirstCuisineRecipesPage(slug: string) {
  "use cache: remote";
  tagged(recipes, CACHE_TAGS.cuisine(slug));
  return api.public.recipe.getInfiniteRecipesByCuisine({
    slug,
    sortBy: "createdAt",
  });
}

export async function getFirstIngredientRecipesPage(slug: string) {
  "use cache: remote";
  tagged(recipes);
  return api.public.recipe.getInfiniteRecipesByIngredient({
    slug,
    sortBy: "createdAt",
  });
}

export async function getFirstArticlesPage() {
  "use cache: remote";
  tagged(articles);
  return api.public.article.getInfiniteArticles({ sortBy: "createdAt" });
}

type RecipesForSectionInput = Parameters<
  typeof api.public.recipe.getRecipesForSection
>[0];

// Keyed per section so two "random" sections with the same input don't share one cached pick
export async function getRecipesForSection(
  _sectionId: string,
  input: RecipesForSectionInput,
) {
  "use cache: remote";
  tagged(recipes);
  if (input.mode === "most_viewed" || input.mode === "trending") {
    cacheTag(CACHE_TAGS.viewStats);
  }
  return api.public.recipe.getRecipesForSection(input);
}

type ArticlesForSectionInput = Parameters<
  typeof api.public.article.getArticlesForSection
>[0];

export async function getArticlesForSection(
  _sectionId: string,
  input: ArticlesForSectionInput,
) {
  "use cache: remote";
  tagged(articles);
  return api.public.article.getArticlesForSection(input);
}

// shortcut: only edits and deletes expire the comments tag, so new comments show after
// the `content` profile's revalidate (1h); expire it on add if that's too slow.
export async function getRecentRecipeComments(limit: number) {
  "use cache: remote";
  tagged(recipes, CACHE_TAGS.comments);
  return api.public.comment.getRecentRecipeComments(limit);
}

export async function getSitemapSlugs() {
  "use cache: remote";
  tagged(recipes, categories, cuisines, articles);
  const [recipesSlugs, categoriesSlugs, cuisinesSlugs, articlesSlugs] =
    await Promise.all([
      api.public.recipe.getRecipesSlugs(),
      api.public.category.getCategoriesSlugs(),
      api.public.cuisine.getCuisinesSlugs(),
      api.public.article.getArticlesSlugs(),
    ]);

  return { recipesSlugs, categoriesSlugs, cuisinesSlugs, articlesSlugs };
}
