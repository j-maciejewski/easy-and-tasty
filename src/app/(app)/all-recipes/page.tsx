import { Metadata } from "next";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/app/Breadcrumbs";
import { EmptyState } from "@/components/app/EmptyState";
import { InfiniteRecipeList } from "@/components/app/InfiniteRecipeList";
import { PageHeading } from "@/components/app/PageHeading";
import { RecipeGrid } from "@/components/app/RecipeGrid";
import { SortSelect } from "@/components/app/SortSelect";
import { APP_DESCRIPTION } from "@/consts";
import {
  getFirstAllRecipesPage,
  getSeo,
  getTotalRecipesCount,
} from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeo("recipes");

  if (!seo)
    return parseMetadata("All recipes", APP_DESCRIPTION, "/all-recipes");

  return parseMetadata(
    seo.title ?? "All recipes",
    seo.description,
    "/all-recipes",
    seo.image,
  );
}

export default async function () {
  const [recipesCount, newestPage, alphabeticalPage] = await Promise.all([
    getTotalRecipesCount(),
    getFirstAllRecipesPage("createdAt"),
    getFirstAllRecipesPage("title"),
  ]);

  return (
    <div className="w-full">
      <Breadcrumbs
        paths={[{ label: "All recipes", href: "/all-recipes", active: true }]}
      />
      <PageHeading
        title={"All recipes"}
        description={
          "Every recipe on the site, newest first. Sort them however suits you."
        }
      >
        {recipesCount !== 0 && (
          <Suspense>
            <SortSelect />
          </Suspense>
        )}
      </PageHeading>
      {recipesCount !== 0 ? (
        <>
          <p className="text-muted-foreground mb-6 text-sm">
            {recipesCount} {recipesCount === 1 ? "recipe" : "recipes"}
          </p>
          <Suspense fallback={<RecipeGrid recipes={newestPage.recipes} />}>
            <InfiniteRecipeList
              type="all"
              initialPages={{ createdAt: newestPage, title: alphabeticalPage }}
            />
          </Suspense>
        </>
      ) : (
        <EmptyState
          title="No recipes here yet"
          description="New recipes are added regularly. Browse everything we have in the meantime."
          action={{ label: "Browse all recipes", href: "/all-recipes" }}
        />
      )}
    </div>
  );
}
