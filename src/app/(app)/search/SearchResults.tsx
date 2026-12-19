"use client";

import { LoaderCircle } from "lucide-react";

import { RecipeGrid } from "@/components/app";
import { useLoadMore } from "@/components/app/useLoadMore";
import { Button } from "@/components/ui";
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

  // After a failed page the button below retries, rather than the observer
  // refiring straight away
  const loadMoreRef = useLoadMore(
    fetchNextPage,
    hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
  );

  return (
    <>
      <RecipeGrid
        recipes={data.pages.flatMap((page) => page.recipes)}
        animateFrom={data.pages[0]?.recipes.length}
      />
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
