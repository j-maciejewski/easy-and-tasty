"use client";

import { LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

import type { RouterOutputs } from "@/trpc/react";
import { api } from "@/trpc/react";

import { RecipeGrid } from "./RecipeGrid";
import { RecipeGridSkeleton } from "./RecipeGridSkeleton";

type RecipesPage = RouterOutputs["public"]["recipe"]["getInfiniteAllRecipes"];

export type InfiniteRecipeListProps = (
  | {
      type: "all";
    }
  | {
      slug: string;
      type: "cuisine" | "category";
    }
) & {
  /** Server-fetched first page for the default sort */
  initialPage?: RecipesPage;
};

export const InfiniteRecipeList = (props: InfiniteRecipeListProps) => {
  const searchParams = useSearchParams();
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const sortBy = searchParams.get("sortBy") || "createdAt";
  const initialData =
    props.initialPage && sortBy === "createdAt"
      ? { pages: [props.initialPage], pageParams: [undefined] }
      : undefined;

  const {
    data: recipes,
    error,
    isLoading,
    isFetching,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = props.type === "all"
    ? api.public.recipe.getInfiniteAllRecipes.useInfiniteQuery(
        {
          sortBy: sortBy as "title" | "createdAt",
        },
        {
          getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
          initialData,
        },
      )
    : api.public.recipe[
        props.type === "category"
          ? "getInfiniteRecipesByCategory"
          : "getInfiniteRecipesByCuisine"
      ].useInfiniteQuery(
        {
          slug: props.slug,
          sortBy: sortBy as "title" | "createdAt",
        },
        {
          getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
          initialData,
        },
      );

  useEffect(() => {
    const loadMore = loadMoreRef.current;

    if (!loadMore || !hasNextPage || isFetchingNextPage) {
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
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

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
    <>
      <RecipeGrid recipes={recipes.pages.flatMap((page) => page.recipes)} />
      <div ref={loadMoreRef} />
      {isFetching && (
        <LoaderCircle className="text-muted-foreground mx-auto my-4 animate-spin" />
      )}
    </>
  );
};
