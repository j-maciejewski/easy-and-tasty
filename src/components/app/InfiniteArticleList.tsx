"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";

import { type RouterOutputs, useTRPC } from "@/trpc/react";

import { ArticlesList } from "./ArticlesList";
import { LoadMoreError } from "./LoadMoreError";
import { useLoadMore } from "./useLoadMore";

type ArticlesPage = RouterOutputs["public"]["article"]["getInfiniteArticles"];

export const InfiniteArticleList = ({
  initialPage,
}: {
  /** Server-fetched first page for the default sort */
  initialPage?: ArticlesPage;
}) => {
  const api = useTRPC();
  const searchParams = useSearchParams();
  const sortBy = searchParams.get("sortBy") || "createdAt";
  const initialData =
    initialPage && sortBy === "createdAt"
      ? { pages: [initialPage], pageParams: [null] }
      : undefined;

  const {
    data,
    error,
    isLoading,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery(
    api.public.article.getInfiniteArticles.infiniteQueryOptions(
      { sortBy: sortBy as "title" | "createdAt" },
      {
        getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
        initialData,
      },
    ),
  );

  const loadMoreRef = useLoadMore(
    fetchNextPage,
    !!hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
  );

  if (isLoading) {
    return (
      <LoaderCircle className="text-muted-foreground mx-auto my-4 animate-spin" />
    );
  }

  if (error && !data) {
    return (
      <p className="text-destructive">
        Articles couldn't be loaded: {error.message}. Refresh the page to try
        again.
      </p>
    );
  }

  if (!data) {
    return <div>No articles found.</div>;
  }

  return (
    <>
      <ArticlesList
        articles={data.pages.flatMap((page) => page.articles)}
        variant="cards"
      />
      <div ref={loadMoreRef} />
      {isFetching && (
        <LoaderCircle className="text-muted-foreground mx-auto my-4 animate-spin" />
      )}
      {isFetchNextPageError && !isFetchingNextPage && (
        <LoadMoreError
          message="More articles couldn't be loaded."
          onRetry={() => fetchNextPage()}
        />
      )}
    </>
  );
};
