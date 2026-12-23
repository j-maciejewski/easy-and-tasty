"use client";

import { useQuery } from "@tanstack/react-query";
import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { use } from "react";

import {
  getDashboardArticlePath,
  getDashboardRecipePath,
  Path,
} from "@/config/paths";
import { PaginationContext } from "@/context";
import { type RouterOutputs, useTRPC } from "@/trpc/react";
import { searchItems } from "@/utils";
import { useDebouncedSearchQuery } from "@/utils/dashboard";

import {
  getTableEmptyState,
  StatusBadge,
  TableColumn,
  TableShell,
  useSyncTotalItems,
} from "../shared";

type BrokenItem =
  RouterOutputs["authorized"]["brokenContent"]["getBrokenContent"][number];

const TYPE_LABELS = { recipe: "Recipe", article: "Article", home: "Home page" };

const getEditPath = ({ type, id }: BrokenItem) =>
  type === "recipe"
    ? getDashboardRecipePath(id)
    : type === "article"
      ? getDashboardArticlePath(id)
      : Path.DASHBOARD_HOME_SECTIONS;

const columns: TableColumn<BrokenItem>[] = [
  {
    label: "Title",
    render: (item) => (
      <Link
        href={getEditPath(item)}
        className="hover:text-primary font-medium underline-offset-4 hover:underline"
      >
        {item.title}
      </Link>
    ),
  },
  {
    label: "What's wrong",
    render: ({ issues }) => (
      <ul className="min-w-64 space-y-1 wrap-anywhere whitespace-normal">
        {issues.map((issue) => (
          <li key={issue}>{issue}</li>
        ))}
      </ul>
    ),
  },
  { label: "Type", render: ({ type }) => TYPE_LABELS[type] },
  {
    label: "Status",
    render: ({ isPublished }) => <StatusBadge isPublished={isPublished} />,
  },
];

export const BrokenContentTable = () => {
  const api = useTRPC();
  const { pagination } = use(PaginationContext)!;
  const search = useDebouncedSearchQuery();

  const { data, isLoading, isFetching, error } = useQuery(
    api.authorized.brokenContent.getBrokenContent.queryOptions(undefined, {
      // Almost any edit in the dashboard can change this list
      staleTime: 0,
    }),
  );

  const items = searchItems(data ?? [], ["title"], search.debouncedQuery);

  useSyncTotalItems(data && items.length, { toFirstPage: true });

  return (
    <TableShell
      search={search}
      searchPlaceholder="Search broken content"
      storageKey="broken-content"
      error={error}
      isLoading={isLoading}
      isFetching={isFetching}
      columns={columns}
      data={items.slice(
        (pagination.currentPage - 1) * pagination.itemsPerPage,
        pagination.currentPage * pagination.itemsPerPage,
      )}
      getRowKey={({ type, id }) => `${type}-${id}`}
      emptyState={
        search.debouncedQuery
          ? getTableEmptyState({
              entity: "item",
              isFiltered: true,
              onClear: search.clearQuery,
            })
          : {
              icon: CircleCheck,
              title: "Nothing to fix",
              description:
                "Every recipe, article and home page section looks fine.",
            }
      }
    />
  );
};
