import { Metadata } from "next";
import { notFound } from "next/navigation";

import { getSuggestedRecipes } from "@/lib/data";
import { api } from "@/trpc/server";

import { ArticleView } from "../../../[...slug]/ArticleView";
import { RecipeView } from "../../../recipe/[slug]/RecipeView";

// Editor previews of drafts and unsaved-to-public changes: rendered per request
// from the signed token, never prerendered or indexed. Kept off the public
// routes so those can stay fully static.
export const instant = false;

type PreviewPageProps = PageProps<"/preview/[type]/[token]">;

const loadPreview = async (params: PreviewPageProps["params"]) => {
  const { type, token } = await params;
  const decoded = decodeURIComponent(token);

  if (type === "recipe") {
    const recipe = await api.public.recipe.getRecipePreview(decoded);
    return recipe ? ({ type, recipe } as const) : null;
  }
  if (type === "article") {
    const page = await api.public.article.getArticlePreview(decoded);
    return page ? ({ type, page } as const) : null;
  }
  return null;
};

export async function generateMetadata({
  params,
}: PreviewPageProps): Promise<Metadata> {
  const preview = await loadPreview(params);
  const title =
    preview?.type === "recipe" ? preview.recipe.title : preview?.page.title;

  return {
    title: title ? `Preview: ${title}` : "Preview",
    robots: { index: false, follow: false },
  };
}

export default async function ({ params }: PreviewPageProps) {
  const preview = await loadPreview(params);

  if (!preview) notFound();

  if (preview.type === "article") {
    return <ArticleView page={preview.page} preview />;
  }

  return (
    <RecipeView
      recipe={preview.recipe}
      suggestedRecipes={await getSuggestedRecipes()}
      preview
    />
  );
}
