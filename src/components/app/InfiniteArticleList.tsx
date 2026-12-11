"use client";

import { LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

import type { RouterOutputs } from "@/trpc/react";
import { api } from "@/trpc/react";

import { ArticlesList } from "./ArticlesList";

type ArticlesPage = RouterOutputs["public"]["article"]["getInfiniteArticles"];

export const InfiniteArticleList = ({
  initialPage,
}: {
  /** Server-fetched first page for the default sort */
  initialPage?: ArticlesPage;
}) => {
  const searchParams = useSearchParams();
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const sortBy = searchParams.get("sortBy") || "createdAt";
  const initialData =
    initialPage && sortBy === "createdAt"
      ? { pages: [initialPage], pageParams: [undefined] }
      : undefined;

  const {
    data,
    error,
    isLoading,
    isFetching,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = api.public.article.getInfiniteArticles.useInfiniteQuery(
    {
      sortBy: sortBy as "title" | "createdAt",
    },
    {
      getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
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
    return (
      <LoaderCircle className="text-muted-foreground mx-auto my-4 animate-spin" />
    );
  }

  if (error) {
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
    </>
  );
};
