import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/app/Breadcrumbs";
import { EmptyState } from "@/components/app/EmptyState";
import { InfiniteRecipeList } from "@/components/app/InfiniteRecipeList";
import { PageHeading } from "@/components/app/PageHeading";
import { RecipeGrid } from "@/components/app/RecipeGrid";
import { SortSelect } from "@/components/app/SortSelect";
import {
  getCuisine,
  getCuisineRecipesCount,
  getFirstCuisineRecipesPage,
} from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";
import { api } from "@/trpc/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const cuisine = await getCuisine((await params).slug);

  if (!cuisine) return {};

  return parseMetadata(
    cuisine.name,
    cuisine.description,
    `/cuisines/${cuisine.slug}`,
  );
}

export async function generateStaticParams() {
  return await api.public.cuisine.getCuisinesSlugs();
}

export default async function ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const cuisineSlug = (await params).slug;

  const [cuisine, recipesCount, newestPage, alphabeticalPage] =
    await Promise.all([
      getCuisine(cuisineSlug),
      getCuisineRecipesCount(cuisineSlug),
      getFirstCuisineRecipesPage(cuisineSlug, "createdAt"),
      getFirstCuisineRecipesPage(cuisineSlug, "title"),
    ]);

  if (!cuisine) notFound();

  return (
    <div className="w-full">
      <Breadcrumbs
        paths={[
          { label: "Cuisines", href: "/cuisines" },
          {
            label: cuisine.name,
            href: `/cuisines/${cuisine.slug}`,
            active: true,
          },
        ]}
      />
      <PageHeading title={cuisine.name} description={cuisine.description}>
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
              slug={cuisineSlug}
              type="cuisine"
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
