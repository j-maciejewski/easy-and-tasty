import { Metadata } from "next";
import { notFound } from "next/navigation";
import { type ComponentProps, Suspense } from "react";

import {
  Breadcrumbs,
  EmptyState,
  FilteredRecipesCount,
  HiddenRecipesLine,
  InfiniteRecipeList,
  JsonLd,
  PageHeading,
  RecipeFilters,
  RecipeGrid,
  RecipesCount,
  SortSelect,
} from "@/components/app";
import {
  getCategory,
  getCategoryRecipesCount,
  getCuisine,
  getCuisineRecipesCount,
  getFirstCategoryRecipesPage,
  getFirstCuisineRecipesPage,
  getFirstIngredientRecipesPage,
  getIngredient,
  getIngredientRecipesCount,
} from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";
import { getRecipeListStructuredData } from "@/lib/structuredData";
import { TRPCReactProvider } from "@/trpc/react";

type ListProps = ComponentProps<typeof InfiniteRecipeList>;

type RecipeListingProps = {
  breadcrumbs: ComponentProps<typeof Breadcrumbs>["paths"];
  title: string;
  description: string;
  recipesCount: number;
  list: ListProps & { initialPage: NonNullable<ListProps["initialPage"]> };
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
        <JsonLd data={getRecipeListStructuredData(list.initialPage.recipes)} />
        <h2 className="sr-only">Recipes</h2>
        {list.type === "all" && <RecipeFilters />}
        <HiddenRecipesLine offer={list.type !== "all"} />
        <Suspense
          fallback={
            <div className="in-data-avoided:invisible">
              <RecipesCount count={recipesCount} />
              <RecipeGrid recipes={list.initialPage.recipes} />
            </div>
          }
        >
          <TRPCReactProvider>
            <FilteredRecipesCount
              total={recipesCount}
              list={
                list.type === "all"
                  ? undefined
                  : { type: list.type, slug: list.slug }
              }
            />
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
    titleSuffix: " - Recipes",
    getOne: getCategory,
    getCount: getCategoryRecipesCount,
    getFirstPage: getFirstCategoryRecipesPage,
  },
  cuisines: {
    type: "cuisine",
    label: "Cuisines",
    titleSuffix: " recipes",
    getOne: getCuisine,
    getCount: getCuisineRecipesCount,
    getFirstPage: getFirstCuisineRecipesPage,
  },
  ingredients: {
    type: "ingredient",
    label: "Ingredients",
    titleSuffix: " - Recipes",
    getOne: getIngredient,
    getCount: getIngredientRecipesCount,
    getFirstPage: getFirstIngredientRecipesPage,
  },
} as const;

type Taxonomy = keyof typeof TAXONOMIES;
type SlugParams = Promise<{ slug: string }>;

export async function getTaxonomyItemMetadata(
  taxonomy: Taxonomy,
  params: SlugParams,
): Promise<Metadata> {
  const { titleSuffix, getOne, getFirstPage } = TAXONOMIES[taxonomy];
  const slug = (await params).slug;
  const [item, { recipes }] = await Promise.all([
    getOne(slug),
    getFirstPage(slug),
  ]);

  if (!item) return {};

  return parseMetadata(
    `${item.name}${titleSuffix}`,
    item.description,
    `/${taxonomy}/${item.slug}`,
    recipes[0]?.image,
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

  const [item, recipesCount, initialPage] = await Promise.all([
    getOne(slug),
    getCount(slug),
    getFirstPage(slug),
  ]);

  if (!item) notFound();

  return (
    <RecipeListing
      breadcrumbs={[
        { label, href: `/${taxonomy}` },
        { label: item.name, href: `/${taxonomy}/${item.slug}` },
      ]}
      title={item.name}
      description={item.description}
      recipesCount={recipesCount}
      list={{
        type,
        slug,
        initialPage,
      }}
    />
  );
};
