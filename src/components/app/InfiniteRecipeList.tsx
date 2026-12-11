"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

import type { RouterOutputs } from "@/trpc/react";
import { api } from "@/trpc/react";

import { RecipeGrid } from "./RecipeGrid";
import { RecipeGridSkeleton } from "./RecipeGridSkeleton";

type RecipesPage = RouterOutputs["public"]["recipe"]["getInfiniteAllRecipes"];
type RecipeSortBy = "createdAt" | "title";

export type InfiniteRecipeListProps = (
  | {
      type: "all";
    }
  | {
      slug: string;
      type: "cuisine" | "category";
    }
) & {
  /** Server-fetched first page for each sort order */
  initialPages?: Record<RecipeSortBy, RecipesPage>;
};

export const InfiniteRecipeList = (props: InfiniteRecipeListProps) => {
  const searchParams = useSearchParams();
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const sortBy: RecipeSortBy =
    searchParams.get("sortBy") === "title" ? "title" : "createdAt";
  const initialPage = props.initialPages?.[sortBy];
  const initialData = initialPage
    ? { pages: [initialPage], pageParams: [undefined] }
    : undefined;

  const {
    data: recipes,
    error,
    isLoading,
    isPlaceholderData,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = props.type === "all"
    ? api.public.recipe.getInfiniteAllRecipes.useInfiniteQuery(
        {
          sortBy,
        },
        {
          getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
          initialData,
          placeholderData: keepPreviousData,
        },
      )
    : api.public.recipe[
        props.type === "category"
          ? "getInfiniteRecipesByCategory"
          : "getInfiniteRecipesByCuisine"
      ].useInfiniteQuery(
        {
          slug: props.slug,
          sortBy,
        },
        {
          getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
          initialData,
          placeholderData: keepPreviousData,
        },
      );

  useEffect(() => {
    const loadMore = loadMoreRef.current;

    // Placeholder pages belong to the previous sort, so their cursor is meaningless here
    if (!loadMore || !hasNextPage || isFetchingNextPage || isPlaceholderData) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          fetchNextPage();
        }
      },
      { rootMargin: "400px" },
    );

    observer.observe(loadMore);
    return () => {
      observer.disconnect();
    };
  }, [hasNextPage, isFetchingNextPage, isPlaceholderData, fetchNextPage]);

  if (isLoading) {
    return <RecipeGridSkeleton />;
  }

  if (error) {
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

  return (
    <div className="relative">
      {isPlaceholderData && (
        // Zero-height sticky track keeps the pill visible while scrolled without shifting the grid
        <div className="sticky top-4 z-10 flex h-0 justify-center">
          <div
            role="status"
            className="bg-card text-muted-foreground flex h-fit items-center gap-2 rounded-full px-4 py-2 text-sm shadow-sm"
          >
            <LoaderCircle className="size-4 animate-spin" />
            Sorting recipes…
          </div>
        </div>
      )}
      <div
        className={
          isPlaceholderData ? "opacity-60 transition-opacity" : undefined
        }
        aria-busy={isPlaceholderData}
      >
        <RecipeGrid recipes={recipes.pages.flatMap((page) => page.recipes)} />
      </div>
      <div ref={loadMoreRef} />
      {isFetchingNextPage && (
        <LoaderCircle className="text-muted-foreground mx-auto my-4 animate-spin" />
      )}
    </div>
  );
};
