import { Metadata } from "next";
import { notFound } from "next/navigation";

import { getRecipe, getSuggestedRecipes } from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";
import { withPlaceholderParam } from "@/lib/utils";
import { api } from "@/trpc/server";

import { RecipeView } from "./RecipeView";

// Unknown slugs wait for their static render instead of getting the App Shell
// first, so notFound() still answers 404.
export const ensureStatic = "navigation";

type RecipePageProps = PageProps<"/recipe/[slug]">;

export async function generateMetadata({
  params,
}: RecipePageProps): Promise<Metadata> {
  const recipe = await getRecipe((await params).slug);

  if (!recipe) return {};

  return parseMetadata(
    recipe.title,
    recipe.description,
    `/recipe/${recipe.slug}`,
    recipe.image,
    "article",
  );
}

export const generateStaticParams = async () =>
  withPlaceholderParam(
    (await api.public.recipe.getRecipesSlugs()).map(({ slug }) => ({ slug })),
    { slug: "_" },
  );

export default async function ({ params }: RecipePageProps) {
  const [recipe, suggestedRecipes] = await Promise.all([
    getRecipe((await params).slug),
    getSuggestedRecipes(),
  ]);

  if (!recipe) {
    notFound();
  }

  return <RecipeView recipe={recipe} suggestedRecipes={suggestedRecipes} />;
}
