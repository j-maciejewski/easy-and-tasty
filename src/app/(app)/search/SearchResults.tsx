"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";

import {
  NoVisibleRecipes,
  RecipeGrid,
  RecipeGridSkeleton,
} from "@/components/app";
import { LoadMoreError } from "@/components/app/LoadMoreError";
import { useLoadMore } from "@/components/app/useLoadMore";
import { useAvoidInput } from "@/context/avoided";
import { type RouterOutputs, useTRPC } from "@/trpc/react";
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
  const {
    data,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useInfiniteQuery(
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

  // After a failed page the button below retries, rather than the observer
  // refiring straight away
  const loadMoreRef = useLoadMore(
    fetchNextPage,
    hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
  );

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
        {total === 1 ? "1 recipe" : `${total} recipes`}, best matches first
      </p>
      <RecipeGrid
        recipes={data.pages.flatMap((page) => page.recipes)}
        animateFrom={data.pages[0]?.recipes.length}
      />
      <div ref={loadMoreRef} />
      {isFetchingNextPage && (
        <LoaderCircle className="text-muted-foreground mx-auto my-4 animate-spin" />
      )}
      {isFetchNextPageError && !isFetchingNextPage && (
        <LoadMoreError
          message="More results couldn't be loaded."
          onRetry={() => fetchNextPage()}
        />
      )}
    </div>
  );
};
