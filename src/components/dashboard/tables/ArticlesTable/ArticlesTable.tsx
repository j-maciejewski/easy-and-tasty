"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import {
  getDashboardArticlePath,
  getDashboardArticleStatsPath,
} from "@/config/paths";
import { useTRPC } from "@/trpc/react";
import {
  getArticlesTableInput,
  useArticlesActions,
  useWithReturnTo,
} from "@/utils/dashboard";

import {
  DateCell,
  PublishableTable,
  statusColumn,
  titleColumns,
  usePublishableTable,
  useSyncTotalItems,
} from "../shared";

export const ArticlesTable = () => {
  const api = useTRPC();
  const table = usePublishableTable();
  const { search, status, sort, pagination } = table;

  const {
    data: articles,
    isLoading,
    isFetching,
    error,
  } = useQuery(
    api.authorized.article.getArticles.queryOptions(
      getArticlesTableInput({
        query: search.debouncedQuery,
        sort,
        pagination,
        status,
      }),
      { placeholderData: keepPreviousData },
    ),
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
        ...titleColumns,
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
