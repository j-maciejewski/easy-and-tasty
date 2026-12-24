/**
 * Tags attached to the `use cache` entries in `@/lib/data`. Mutations invalidate them through
 * `@/server/revalidate` so published changes show up immediately instead of after the `content` cacheLife profile's revalidate time.
 *
 * List entries carry the plural tag (`recipes`, `categories`, ...); single-entity entries carry only
 * their per-slug tag, so editing one item doesn't drop every other item's cached page.
 */
export const CACHE_TAGS = {
  seo: "seo",
  navigation: "navigation",
  home: "home",
  recipes: "recipes",
  articles: "articles",
  categories: "categories",
  cuisines: "cuisines",
  menus: "menus",
  media: "media",
  comments: "comments",
  /** Recipe card sets shown on every recipe page, kept off `recipes` so a plain edit doesn't expire them all. */
  suggestedRecipes: "suggested-recipes",
  /** Listings built from the view stats the daily events cron refreshes. */
  viewStats: "view-stats",
  recipe: (slug: string) => `recipe:${slug}`,
  article: (slug: string) => `article:${slug}`,
  category: (slug: string) => `category:${slug}`,
  cuisine: (slug: string) => `cuisine:${slug}`,
  menu: (slug: string) => `menu:${slug}`,
} as const;

/** Tags to expire when the given recipes change. Pass both old and new slugs on a rename. */
export const recipeCacheTags = (slugs: string[]) => [
  CACHE_TAGS.recipes,
  ...slugs.map(CACHE_TAGS.recipe),
];

const recipeCardFields = [
  "title",
  "description",
  "image",
  "difficulty",
  "servings",
  "time",
] as const;

type RecipeCardState = Record<(typeof recipeCardFields)[number], unknown> & {
  published: boolean;
};

/** Whether a recipe edit changes what its card in the suggestion sets shows, or whether it is listed at all. */
export const changesSuggestedRecipes = (
  before: RecipeCardState | undefined,
  after: RecipeCardState,
) =>
  !before ||
  before.published !== after.published ||
  (after.published &&
    recipeCardFields.some((field) => before[field] !== after[field]));

/** Tags to expire when the given articles change. Pass both old and new slugs on a rename. */
export const articleCacheTags = (slugs: string[]) => [
  CACHE_TAGS.articles,
  ...slugs.map(CACHE_TAGS.article),
];

/** Tags to expire when the given menus change. Pass both old and new slugs on a rename. */
export const menuCacheTags = (slugs: string[]) => [
  CACHE_TAGS.menus,
  ...slugs.map(CACHE_TAGS.menu),
];

/**
 * Tags to expire when the given categories change. Recipe detail entries list their categories, so
 * the recipes linked to those categories are expired too.
 */
export const categoryCacheTags = (
  categorySlugs: string[],
  linkedRecipeSlugs: string[],
) => [
  CACHE_TAGS.categories,
  ...categorySlugs.map(CACHE_TAGS.category),
  ...linkedRecipeSlugs.map(CACHE_TAGS.recipe),
];

/**
 * Tags to expire when the given cuisines change. Recipe detail entries list their cuisines, so the
 * recipes linked to those cuisines are expired too.
 */
export const cuisineCacheTags = (
  cuisineSlugs: string[],
  linkedRecipeSlugs: string[],
) => [
  CACHE_TAGS.cuisines,
  ...cuisineSlugs.map(CACHE_TAGS.cuisine),
  ...linkedRecipeSlugs.map(CACHE_TAGS.recipe),
];
