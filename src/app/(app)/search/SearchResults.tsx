"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import {
  NoVisibleRecipes,
  RecipeGrid,
  RecipeGridSkeleton,
} from "@/components/app";
import { LoadMore, LoadMoreError } from "@/components/app/LoadMore";
import { useAvoidInput } from "@/context/avoided";
import { type RouterOutputs, useTRPC } from "@/trpc/react";
import { countNoun } from "@/utils/countNoun";
import type { RecipeFilters } from "@/utils/recipeFilters";

type SearchPage = RouterOutputs["public"]["recipe"]["searchRecipes"];

interface SearchResultsProps {
  query: string;
  filters: RecipeFilters;
  pageSize: number;
  initialPage: SearchPage;
}

export const SearchResults = ({
  query,
  filters,
  pageSize,
  initialPage,
}: SearchResultsProps) => {
  const api = useTRPC();
  const avoidInput = useAvoidInput();
  const search = useInfiniteQuery(
    api.public.recipe.searchRecipes.infiniteQueryOptions(
      { query, ...filters, ...avoidInput, limit: pageSize },
      {
        getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
        initialData: avoidInput.avoid
          ? undefined
          : { pages: [initialPage], pageParams: [null] },
      },
    ),
  );

  const { data, isError, refetch } = search;

  if (!data) {
    return isError ? (
      <LoadMoreError
        message="Results couldn't be loaded."
        onRetry={() => refetch()}
      />
    ) : (
      <RecipeGridSkeleton />
    );
  }

  const total = data.pages[0]?.total ?? 0;

  if (!total) return <NoVisibleRecipes />;

  return (
    <div className={avoidInput.avoid ? undefined : "in-data-avoided:invisible"}>
      <p className="text-muted-foreground mb-6 text-sm" aria-live="polite">
        {countNoun(total, "recipe")}, best matches first
      </p>
      <RecipeGrid
        recipes={data.pages.flatMap((page) => page.recipes)}
        animateFrom={data.pages[0]?.recipes.length}
      />
      <LoadMore
        query={search}
        errorMessage="More results couldn't be loaded."
      />
    </div>
  );
};
