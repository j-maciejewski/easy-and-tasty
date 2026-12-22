import { Metadata } from "next";
import { notFound } from "next/navigation";
import { type ComponentProps, Suspense } from "react";

import {
  Breadcrumbs,
  EmptyState,
  InfiniteRecipeList,
  PageHeading,
  RecipeGrid,
  SortSelect,
  TaxonomyGrid,
} from "@/components/app";
import {
  getCategories,
  getCategory,
  getCategoryRecipesCount,
  getCuisine,
  getCuisineRecipesCount,
  getCuisines,
  getFirstCategoryRecipesPage,
  getFirstCuisineRecipesPage,
} from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";
import { TRPCReactProvider } from "@/trpc/react";

type ListProps = ComponentProps<typeof InfiniteRecipeList>;

type RecipeListingProps = {
  breadcrumbs: ComponentProps<typeof Breadcrumbs>["paths"];
  title: string;
  description: string;
  recipesCount: number;
  list: ListProps & { initialPages: NonNullable<ListProps["initialPages"]> };
};

export const RecipeListing = ({
  breadcrumbs,
  title,
  description,
  recipesCount,
  list,
}: RecipeListingProps) => (
  <div className="w-full">
    <Breadcrumbs paths={breadcrumbs} />
    <PageHeading title={title} description={description}>
      {recipesCount !== 0 && (
        <Suspense>
          <SortSelect />
        </Suspense>
      )}
    </PageHeading>
    {recipesCount !== 0 ? (
      <>
        <h2 className="sr-only">Recipes</h2>
        <p className="text-muted-foreground mb-6 text-sm">
          {recipesCount} {recipesCount === 1 ? "recipe" : "recipes"}
        </p>
        <Suspense
          fallback={
            <RecipeGrid recipes={list.initialPages.createdAt.recipes} />
          }
        >
          <TRPCReactProvider>
            <InfiniteRecipeList {...list} />
          </TRPCReactProvider>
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

const TAXONOMIES = {
  categories: {
    type: "category",
    label: "Categories",
    description: "Pick a meal type or occasion to see every recipe that fits",
    getAll: getCategories,
    getOne: getCategory,
    getCount: getCategoryRecipesCount,
    getFirstPage: getFirstCategoryRecipesPage,
  },
  cuisines: {
    type: "cuisine",
    label: "Cuisines",
    description: "Cook your way around the world, one cuisine at a time",
    getAll: getCuisines,
    getOne: getCuisine,
    getCount: getCuisineRecipesCount,
    getFirstPage: getFirstCuisineRecipesPage,
  },
} as const;

type Taxonomy = keyof typeof TAXONOMIES;
type SlugParams = Promise<{ slug: string }>;

export const TaxonomyIndexPage = async ({
  taxonomy,
}: {
  taxonomy: Taxonomy;
}) => {
  const { label, description, getAll } = TAXONOMIES[taxonomy];
  const path = `/${taxonomy}` as const;

  return (
    <div className="w-full">
      <Breadcrumbs paths={[{ label, href: path, active: true }]} />
      <PageHeading title={label} description={description} />
      <TaxonomyGrid items={await getAll()} basePath={path} />
    </div>
  );
};

export async function getTaxonomyItemMetadata(
  taxonomy: Taxonomy,
  params: SlugParams,
): Promise<Metadata> {
  const item = await TAXONOMIES[taxonomy].getOne((await params).slug);

  if (!item) return {};

  return parseMetadata(
    item.name,
    item.description,
    `/${taxonomy}/${item.slug}`,
  );
}

export const TaxonomyRecipesPage = async ({
  taxonomy,
  params,
}: {
  taxonomy: Taxonomy;
  params: SlugParams;
}) => {
  const { type, label, getOne, getCount, getFirstPage } = TAXONOMIES[taxonomy];
  const slug = (await params).slug;

  const [item, recipesCount, newestPage, alphabeticalPage] = await Promise.all([
    getOne(slug),
    getCount(slug),
    getFirstPage(slug, "createdAt"),
    getFirstPage(slug, "title"),
  ]);

  if (!item) notFound();

  return (
    <RecipeListing
      breadcrumbs={[
        { label, href: `/${taxonomy}` },
        { label: item.name, href: `/${taxonomy}/${item.slug}`, active: true },
      ]}
      title={item.name}
      description={item.description}
      recipesCount={recipesCount}
      list={{
        type,
        slug,
        initialPages: { createdAt: newestPage, title: alphabeticalPage },
      }}
    />
  );
};
