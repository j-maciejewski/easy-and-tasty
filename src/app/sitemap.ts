import type { MetadataRoute } from "next";

import { Path } from "@/config/paths";
import { env } from "@/env";
import { getListedIngredients, getMenus, getSitemapSlugs } from "@/lib/data";

const lastModifiedOf = ({
  updatedAt,
  publishedAt,
}: {
  updatedAt: Date | null;
  publishedAt: Date | null;
}) => updatedAt ?? publishedAt ?? undefined;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = env.NEXT_PUBLIC_APP_URL;

  const [
    { recipesSlugs, categoriesSlugs, cuisinesSlugs, articlesSlugs },
    ingredients,
    menus,
  ] = await Promise.all([
    getSitemapSlugs(),
    getListedIngredients(),
    getMenus(),
  ]);

  const staticRoutes = (
    [
      ["", "daily", 1],
      [Path.ARTICLES, "daily", 0.9],
      [Path.ALL_RECIPES, "daily", 0.9],
      [Path.CATEGORIES, "weekly", 0.8],
      [Path.CUISINES, "weekly", 0.8],
      [Path.INGREDIENTS, "weekly", 0.8],
      [Path.MENUS, "weekly", 0.8],
      [Path.FAQ, "yearly", 0.3],
      [Path.CONTACT, "yearly", 0.3],
      [Path.PRIVACY_POLICY, "yearly", 0.3],
    ] as const
  ).map(([path, changeFrequency, priority]) => ({
    url: `${baseUrl}${path}`,
    changeFrequency,
    priority,
  }));

  const recipeRoutes: MetadataRoute.Sitemap = recipesSlugs.map((recipe) => ({
    url: `${baseUrl}${Path.RECIPE}/${recipe.slug}`,
    lastModified: lastModifiedOf(recipe),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const taxonomyRoutes: MetadataRoute.Sitemap = [
    ...categoriesSlugs.map(({ slug }) => `${Path.CATEGORIES}/${slug}`),
    ...cuisinesSlugs.map(({ slug }) => `${Path.CUISINES}/${slug}`),
    ...ingredients.map(({ slug }) => `${Path.INGREDIENTS}/${slug}`),
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const menuRoutes: MetadataRoute.Sitemap = menus.map((menu) => ({
    url: `${baseUrl}${Path.MENUS}/${menu.slug}`,
    lastModified: lastModifiedOf(menu),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articlesSlugs.map((article) => ({
    url: `${baseUrl}/${article.slug}`,
    lastModified: lastModifiedOf(article),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [
    ...staticRoutes,
    ...recipeRoutes,
    ...taxonomyRoutes,
    ...menuRoutes,
    ...articleRoutes,
  ];
}
