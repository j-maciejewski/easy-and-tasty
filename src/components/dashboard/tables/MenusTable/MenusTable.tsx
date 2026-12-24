"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { getDashboardMenuPath } from "@/config/paths";
import { useTRPC } from "@/trpc/react";
import {
  getArticlesTableInput,
  useMenusActions,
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

export const MenusTable = () => {
  const api = useTRPC();
  const table = usePublishableTable();
  const { search, status, sort, pagination } = table;

  const {
    data: menus,
    isLoading,
    isFetching,
    error,
  } = useQuery(
    api.authorized.menu.getMenus.queryOptions(
      getArticlesTableInput({
        query: search.debouncedQuery,
        sort,
        pagination,
        status,
      }),
      { placeholderData: keepPreviousData },
    ),
  );
  useSyncTotalItems(menus?.pagination.hitsCount, { trigger: menus });

  const actions = useMenusActions();
  const router = useRouter();
  const withReturnTo = useWithReturnTo();
  const openEditor = (id: number | "new") =>
    router.push(withReturnTo(getDashboardMenuPath(id)));

  return (
    <PublishableTable
      table={table}
      noun="menu"
      plural="menus"
      actions={actions}
      isLoading={isLoading}
      isFetching={isFetching}
      error={error}
      data={menus?.results ?? []}
      onAdd={() => openEditor("new")}
      onEdit={openEditor}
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
