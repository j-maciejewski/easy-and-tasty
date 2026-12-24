"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { type RouterOutputs, useTRPC } from "@/trpc/react";

import { ArticlesList } from "./ArticlesList";
import { LoadMore } from "./LoadMore";

type ArticlesPage = RouterOutputs["public"]["article"]["getInfiniteArticles"];

export const InfiniteArticleList = ({
  initialPage,
}: {
  initialPage: ArticlesPage;
}) => {
  const api = useTRPC();
  const query = useInfiniteQuery(
    api.public.article.getInfiniteArticles.infiniteQueryOptions(
      {},
      {
        getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
        initialData: { pages: [initialPage], pageParams: [null] },
      },
    ),
  );

  return (
    <>
      <ArticlesList
        articles={query.data.pages.flatMap((page) => page.articles)}
        variant="cards"
      />
      <LoadMore
        query={query}
        errorMessage="More articles couldn't be loaded."
      />
    </>
  );
};
