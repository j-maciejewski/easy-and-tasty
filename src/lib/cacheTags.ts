/**
 * Tags attached to the `unstable_cache` entries in `@/lib/data`. Mutations invalidate them through
 * `@/server/revalidate` so published changes show up immediately instead of after `REVALIDATE_TIME`.
 */
export const CACHE_TAGS = {
  seo: "seo",
  navigation: "navigation",
  home: "home",
  recipes: "recipes",
  articles: "articles",
  categories: "categories",
  cuisines: "cuisines",
  media: "media",
  recipe: (slug: string) => `recipe:${slug}`,
  article: (slug: string) => `article:${slug}`,
} as const;
