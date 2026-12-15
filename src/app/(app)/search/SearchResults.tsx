"use client";

import { LoaderCircle } from "lucide-react";
import { useEffect, useRef } from "react";

import { RecipeGrid } from "@/components/app/RecipeGrid";
import { Button } from "@/components/ui/button";
import { api, type RouterOutputs } from "@/trpc/react";

type SearchPage = RouterOutputs["public"]["recipe"]["searchRecipes"];

interface SearchResultsProps {
  query: string;
  pageSize: number;
  initialPage: SearchPage;
}

export const SearchResults = ({
  query,
  pageSize,
  initialPage,
}: SearchResultsProps) => {
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = api.public.recipe.searchRecipes.useInfiniteQuery(
    { query, limit: pageSize },
    {
      getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
      initialData: { pages: [initialPage], pageParams: [undefined] },
    },
  );

  useEffect(() => {
    const loadMore = loadMoreRef.current;
    // After a failed page the button below retries, rather than the observer
    // refiring straight away
    if (
      !loadMore ||
      !hasNextPage ||
      isFetchingNextPage ||
      isFetchNextPageError
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) fetchNextPage();
      },
      { rootMargin: "400px" },
    );

    observer.observe(loadMore);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);

  return (
    <>
      <RecipeGrid recipes={data.pages.flatMap((page) => page.recipes)} />
      <div ref={loadMoreRef} />
      {isFetchingNextPage && (
        <LoaderCircle className="text-muted-foreground mx-auto my-4 animate-spin" />
      )}
      {isFetchNextPageError && !isFetchingNextPage && (
        <div className="mt-8 flex flex-col items-center gap-3 text-sm">
          <p className="text-destructive">More results couldn't be loaded.</p>
          <Button
            variant="outline"
            className="rounded-full"
            onClick={() => fetchNextPage()}
          >
            Try again
          </Button>
        </div>
      )}
    </>
  );
};
