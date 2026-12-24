import "server-only";

import type { Diet } from "@/constants";
import { APP_NAME } from "@/constants/site";
import { env } from "@/env";
import { parseRecipeContent } from "@/utils";

export const absoluteUrl = (pathOrUrl: string) =>
  new URL(pathOrUrl, env.APP_URL).toString();

const organization = () => ({
  "@type": "Organization",
  name: APP_NAME,
  url: absoluteUrl("/"),
});

const toIsoDate = (date: Date | string | null | undefined) =>
  date ? new Date(date).toISOString() : undefined;

// schema.org has no dairy-free diet; low lactose is the closest it defines
const SCHEMA_DIETS: Record<Diet, string> = {
  vegetarian: "https://schema.org/VegetarianDiet",
  vegan: "https://schema.org/VeganDiet",
  "gluten-free": "https://schema.org/GlutenFreeDiet",
  "dairy-free": "https://schema.org/LowLactoseDiet",
};

type RecipeForStructuredData = {
  title: string;
  description: string;
  image: string;
  slug: string;
  content: string;
  time: number;
  prepTime: number | null;
  cookTime: number | null;
  servings: number;
  diets: Diet[];
  createdAt: Date;
  updatedAt: Date | null;
  publishedAt: Date | null;
  avgRating: number;
  ratingsCount: number;
  categories: { name: string }[];
  cuisines: { name: string }[];
};

export function getRecipeStructuredData(recipe: RecipeForStructuredData) {
  const { ingredients, instructions } = parseRecipeContent(recipe.content);
  const url = absoluteUrl(`/recipe/${recipe.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.description,
    image: [absoluteUrl(recipe.image)],
    url,
    mainEntityOfPage: url,
    datePublished: toIsoDate(recipe.publishedAt ?? recipe.createdAt),
    dateModified: toIsoDate(recipe.updatedAt ?? recipe.publishedAt),
    totalTime: `PT${recipe.time}M`,
    ...(recipe.prepTime !== null &&
      recipe.cookTime !== null && {
        prepTime: `PT${recipe.prepTime}M`,
        cookTime: `PT${recipe.cookTime}M`,
      }),
    recipeYield: String(recipe.servings),
    ...(recipe.categories.length > 0 && {
      recipeCategory: recipe.categories.map((category) => category.name),
    }),
    ...(recipe.cuisines.length > 0 && {
      recipeCuisine: recipe.cuisines.map((cuisine) => cuisine.name),
    }),
    ...(recipe.diets.length > 0 && {
      suitableForDiet: recipe.diets.map((diet) => SCHEMA_DIETS[diet]),
    }),
    ...(ingredients.length > 0 && { recipeIngredient: ingredients }),
    ...(instructions.length > 0 && {
      recipeInstructions: instructions.map((text) => ({
        "@type": "HowToStep",
        text,
      })),
    }),
    ...(recipe.ratingsCount > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: recipe.avgRating,
        ratingCount: recipe.ratingsCount,
        bestRating: 5,
        worstRating: 1,
      },
    }),
    author: organization(),
    publisher: organization(),
  };
}

type ArticleForStructuredData = {
  title: string;
  description: string;
  image: string | null;
  slug: string;
  createdAt: Date;
  updatedAt: Date | null;
  publishedAt: Date | null;
};

export function getArticleStructuredData(article: ArticleForStructuredData) {
  const url = absoluteUrl(`/${article.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    ...(article.image && { image: [absoluteUrl(article.image)] }),
    url,
    mainEntityOfPage: url,
    datePublished: toIsoDate(article.publishedAt ?? article.createdAt),
    dateModified: toIsoDate(article.updatedAt ?? article.publishedAt),
    author: organization(),
    publisher: organization(),
  };
}

/** Site name and logo for search results; belongs on the home page only */
export const getWebSiteStructuredData = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: APP_NAME,
  url: absoluteUrl("/"),
  publisher: { ...organization(), logo: absoluteUrl("/icons/icon-512.png") },
});

export const getRecipeListStructuredData = (recipes: { slug: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: recipes.map(({ slug }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: absoluteUrl(`/recipe/${slug}`),
  })),
});

export function getBreadcrumbStructuredData(
  items: Array<{ label: string; href: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}
