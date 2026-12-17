"use client";

import { type ReactNode, useMemo } from "react";

import { searchItems, sortItems } from "@/utils";
import { matchesStatus, type PublishableActions } from "@/utils/dashboard";

import { DateCell } from "./DateCell";
import {
  PublishableTable,
  slugColumn,
  statusColumn,
  usePublishableTable,
} from "./PublishableTable";
import { useSyncTotalItems } from "./useSyncTotalItems";

type TaxonomyItem = CategoryWithCount | CuisineWithCount;

interface TaxonomyTableProps<T extends TaxonomyItem> {
  noun: string;
  plural: string;
  items: Map<number, T> | undefined;
  isLoading: boolean;
  actions: PublishableActions;
  renderForm: (id: number | undefined, onSubmit: () => void) => ReactNode;
}

/** Categories and cuisines are loaded whole, so they filter and page client-side. */
export const TaxonomyTable = <T extends TaxonomyItem>({
  noun,
  plural,
  items,
  isLoading,
  actions,
  renderForm,
}: TaxonomyTableProps<T>) => {
  const table = usePublishableTable();
  const { search, status, sort, pagination } = table;

  const filteredItems = useMemo(() => {
    if (!items) return [];

    const filtered = searchItems(
      [...items.values()].filter(({ publishedAt }) =>
        matchesStatus(publishedAt, status),
      ),
      ["name", "slug", "description"],
      search.debouncedQuery,
    );

    return sortItems(filtered, sort.key as keyof T, sort.order);
  }, [search.debouncedQuery, status, items, sort.key, sort.order]);

  useSyncTotalItems(isLoading ? undefined : filteredItems.length, {
    toFirstPage: true,
  });

  return (
    <PublishableTable
      table={table}
      noun={noun}
      plural={plural}
      actions={actions}
      isLoading={isLoading}
      data={filteredItems.slice(
        (pagination.currentPage - 1) * pagination.itemsPerPage,
        pagination.currentPage * pagination.itemsPerPage,
      )}
      columns={[
        { label: "Name", sortKey: "name", render: ({ name }) => name },
        slugColumn,
        {
          label: "Description",
          sortKey: "description",
          render: ({ description }) => description,
        },
        {
          label: "Recipes",
          sortKey: "recipesCount",
          render: ({ recipesCount }) => recipesCount,
        },
        statusColumn,
        {
          label: "Published at",
          sortKey: "publishedAt",
          render: ({ publishedAt }) => <DateCell date={publishedAt} />,
          defaultHidden: true,
        },
      ]}
      deleteDescriptions={{
        single:
          "Recipes using it will be untagged, not deleted. This action cannot be undone.",
        bulk: "Recipes using them will be untagged, not deleted. This action cannot be undone.",
      }}
      renderForm={renderForm}
    />
  );
};
