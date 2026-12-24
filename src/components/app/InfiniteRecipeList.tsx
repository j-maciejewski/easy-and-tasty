"use client";

import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";

import { useAvoidInput } from "@/context/avoided";
import { cn } from "@/lib/utils";
import { type RouterOutputs, useTRPC } from "@/trpc/react";
import {
  hasRecipeFilters,
  parseRecipeFilters,
  parseRecipeSort,
} from "@/utils/recipeFilters";

import { NoVisibleRecipes } from "./AvoidedIngredients/NoVisibleRecipes";
import { LoadMore } from "./LoadMore";
import { NoFilteredRecipes } from "./NoFilteredRecipes";
import { RecipeGrid } from "./RecipeGrid";
import { RecipeGridSkeleton } from "./RecipeGridSkeleton";

type RecipesPage = RouterOutputs["public"]["recipe"]["getInfiniteAllRecipes"];

const INFINITE_QUERIES = {
  category: "getInfiniteRecipesByCategory",
  cuisine: "getInfiniteRecipesByCuisine",
  ingredient: "getInfiniteRecipesByIngredient",
} as const;

type InfiniteRecipeListProps = (
  | { type: "all" }
  | { slug: string; type: "cuisine" | "category" | "ingredient" }
) & {
  /** Server-fetched first page of the default (newest, unfiltered) list; other lists load on demand */
  initialPage?: RecipesPage;
};

export const InfiniteRecipeList = (props: InfiniteRecipeListProps) => {
  const api = useTRPC();
  const searchParams = useSearchParams();
  const sortBy = parseRecipeSort(searchParams.get("sortBy"));
  const filters =
    props.type === "all"
      ? parseRecipeFilters((name) => searchParams.getAll(name))
      : {};
  const avoidInput = useAvoidInput();
  const isFiltered = hasRecipeFilters(filters);
  const initialPage =
    sortBy === "createdAt" && !isFiltered && !avoidInput.avoid
      ? props.initialPage
      : undefined;
  const queryOptions = {
    // Coming back to the list would otherwise reload every page already shown,
    // one after another. The first page is cached for as long.
    staleTime: 5 * 60 * 1000,
    getNextPageParam: (lastPage: RecipesPage) =>
      lastPage.nextCursor ?? undefined,
    initialData: initialPage
      ? { pages: [initialPage], pageParams: [null] }
      : undefined,
    // The previous list may still have the recipes that are now hidden
    placeholderData: avoidInput.avoid ? undefined : keepPreviousData,
  };

  const query =
    props.type === "all"
      ? useInfiniteQuery(
          api.public.recipe.getInfiniteAllRecipes.infiniteQueryOptions(
            { sortBy, ...filters, ...avoidInput },
            queryOptions,
          ),
        )
      : useInfiniteQuery(
          api.public.recipe[INFINITE_QUERIES[props.type]].infiniteQueryOptions(
            { slug: props.slug, sortBy, ...avoidInput },
            queryOptions,
          ),
        );

  const { data: recipes, error, isLoading, isPlaceholderData } = query;

  if (isLoading) {
    return <RecipeGridSkeleton />;
  }

  if (error && !recipes) {
    return (
      <p className="text-destructive">
        Recipes couldn't be loaded: {error.message}. Refresh the page to try
        again.
      </p>
    );
  }

  if (!recipes) {
    return <div>No recipes found.</div>;
  }

  if (!isPlaceholderData && !recipes.pages[0]?.recipes.length) {
    if (avoidInput.avoid) return <NoVisibleRecipes />;
    if (isFiltered) return <NoFilteredRecipes />;
  }

  // A recipe whose rating drops while someone scrolls comes back on a later page
  const uniqueRecipes = new Map(
    recipes.pages.flatMap((page) =>
      page.recipes.map((recipe) => [recipe.id, recipe]),
    ),
  );

  return (
    <div
      className={cn(
        "relative",
        !avoidInput.avoid && "in-data-avoided:invisible",
      )}
    >
      {isPlaceholderData && (
        // Zero-height sticky track keeps the pill visible while scrolled without shifting the grid
        <div className="sticky top-4 z-10 flex h-0 justify-center">
          <div
            role="status"
            className="bg-card text-muted-foreground flex h-fit items-center gap-2 rounded-xl px-4 py-2 text-sm shadow-sm"
          >
            <LoaderCircle className="size-4 animate-spin" />
            Updating recipes…
          </div>
        </div>
      )}
      <div
        className={
          isPlaceholderData ? "opacity-60 transition-opacity" : undefined
        }
        aria-busy={isPlaceholderData}
      >
        <RecipeGrid
          recipes={[...uniqueRecipes.values()]}
          animateFrom={recipes.pages[0]?.recipes.length}
        />
      </div>
      <LoadMore query={query} errorMessage="More recipes couldn't be loaded." />
    </div>
  );
};
