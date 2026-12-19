"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import {
  getDashboardArticlePath,
  getDashboardArticleStatsPath,
} from "@/config/paths";
import { api } from "@/trpc/react";
import {
  getArticlesTableInput,
  useArticlesActions,
  useWithReturnTo,
} from "@/utils/dashboard";

import {
  DateCell,
  PublishableTable,
  slugColumn,
  statusColumn,
  usePublishableTable,
  useSyncTotalItems,
} from "../shared";

export const ArticlesTable = () => {
  const table = usePublishableTable();
  const { search, status, sort, pagination } = table;

  const {
    data: articles,
    isLoading,
    isFetching,
    error,
  } = api.authorized.article.getArticles.useQuery(
    getArticlesTableInput({
      query: search.debouncedQuery,
      sort,
      pagination,
      status,
    }),
    { placeholderData: keepPreviousData },
  );
  useSyncTotalItems(articles?.pagination.hitsCount, { trigger: articles });

  const actions = useArticlesActions();
  const router = useRouter();
  const withReturnTo = useWithReturnTo();
  const openEditor = (id: number | "new") =>
    router.push(withReturnTo(getDashboardArticlePath(id)));

  return (
    <PublishableTable
      table={table}
      noun="article"
      plural="articles"
      actions={actions}
      isLoading={isLoading}
      isFetching={isFetching}
      error={error}
      data={articles?.results ?? []}
      onAdd={() => openEditor("new")}
      onEdit={openEditor}
      rowActions={(id) => [
        {
          label: "View Stats",
          onClick: () =>
            router.push(withReturnTo(getDashboardArticleStatsPath(id))),
        },
      ]}
      columns={[
        { label: "Title", sortKey: "title", render: ({ title }) => title },
        slugColumn,
        {
          label: "Description",
          sortKey: "description",
          render: ({ description }) => description,
        },
        statusColumn,
        {
          label: "Created at",
          sortKey: "createdAt",
          render: ({ createdAt }) => <DateCell date={createdAt} />,
          defaultHidden: true,
        },
        {
          label: "Updated at",
          sortKey: "updatedAt",
          render: ({ updatedAt }) => <DateCell date={updatedAt} />,
          defaultHidden: true,
        },
        {
          label: "Published at",
          sortKey: "publishedAt",
          render: ({ publishedAt }) => <DateCell date={publishedAt} />,
          defaultHidden: true,
        },
      ]}
    />
  );
};
