import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { use } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PaginationContext } from "@/context/PaginationProvider";
import { cn } from "@/lib/utils";

import { Pagination } from "./Pagination";
import { EmptyState, type EmptyStateProps } from "./tables/shared/EmptyState";
import type { TableColumn } from "./tables/shared/types";

const SKELETON_WIDTHS = [
  "w-32",
  "w-24",
  "w-40",
  "w-16",
  "w-28",
  "w-20",
  "w-36",
];

const getDefaultRowKey = (item: unknown, idx: number): React.Key => {
  const id = (item as { id?: unknown } | null)?.id;
  return typeof id === "string" || typeof id === "number" ? id : idx;
};

export namespace DataTable {
  export interface Props<T, K extends React.Key = React.Key> {
    isLoading?: boolean;
    isFetching?: boolean;
    hiddenColumns: string[];
    data: T[];
    columns: TableColumn<T>[];
    getRowKey?: (item: T) => K;
    emptyState?: EmptyStateProps;
    selectable?: boolean;
    selectedKeys?: K[];
    onSelectionChange?: (keys: K[]) => void;
  }
}

export const DataTable = <T, K extends React.Key = React.Key>({
  isLoading = false,
  isFetching = false,
  hiddenColumns,
  columns,
  data,
  getRowKey,
  emptyState,
  selectable = false,
  selectedKeys = [],
  onSelectionChange,
}: DataTable.Props<T, K>) => {
  const { pagination, sort, handleChangeSort } = use(PaginationContext)!;

  if (!isLoading && data.length === 0) return <EmptyState {...emptyState} />;

  const isRefreshing = isFetching && !isLoading;

  const visibleColumns = columns.filter(
    (column) => !hiddenColumns.includes(column.label),
  );

  const getKey = (item: T, idx: number) =>
    getRowKey?.(item) ?? (getDefaultRowKey(item, idx) as K);
  const pageKeys = data.map(getKey);
  const selectedOnPage = pageKeys.filter((key) => selectedKeys.includes(key));
  const allSelected =
    pageKeys.length > 0 && selectedOnPage.length === pageKeys.length;

  const toggleAll = () =>
    onSelectionChange?.(
      allSelected
        ? selectedKeys.filter((key) => !pageKeys.includes(key))
        : [
            ...selectedKeys,
            ...pageKeys.filter((key) => !selectedKeys.includes(key)),
          ],
    );

  const toggleRow = (key: K) =>
    onSelectionChange?.(
      selectedKeys.includes(key)
        ? selectedKeys.filter((selected) => selected !== key)
        : [...selectedKeys, key],
    );

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            {selectable && (
              <TableHead className="w-10">
                <Checkbox
                  aria-label="Select all rows on this page"
                  disabled={isLoading}
                  checked={
                    allSelected
                      ? true
                      : selectedOnPage.length > 0
                        ? "indeterminate"
                        : false
                  }
                  onCheckedChange={toggleAll}
                />
              </TableHead>
            )}
            {visibleColumns.map((column) => {
              const isRight = column.align === "right";
              const isActive = !!column.sortKey && sort.key === column.sortKey;
              const SortIcon = isActive
                ? sort.order === "asc"
                  ? ArrowUp
                  : ArrowDown
                : ArrowUpDown;

              return (
                <TableHead
                  key={column.label}
                  className={cn(
                    "text-muted-foreground font-normal select-none",
                    isRight && "pr-5 text-right last:pr-5",
                  )}
                  aria-sort={
                    column.sortKey
                      ? isActive
                        ? sort.order === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                      : undefined
                  }
                >
                  {column.sortKey ? (
                    <button
                      type="button"
                      onClick={() => handleChangeSort(column.sortKey as string)}
                      className={cn(
                        "hover:text-foreground focus-visible:ring-ring/50 relative -mx-1 inline-flex items-center rounded-sm px-1 py-0.5 outline-none focus-visible:ring-[3px]",
                        isActive && "text-foreground",
                      )}
                    >
                      {column.label}
                      {/* Out of the flow so sortable headers don't widen columns past the viewport */}
                      <SortIcon
                        aria-hidden
                        className={cn(
                          "absolute top-1/2 size-3.5 -translate-y-1/2",
                          "-right-3.5",
                          !isActive && "opacity-40",
                        )}
                      />
                    </button>
                  ) : (
                    column.label
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody
          aria-busy={isRefreshing || undefined}
          className={cn(
            "transition-opacity",
            isRefreshing && "pointer-events-none opacity-60",
          )}
        >
          {isLoading
            ? Array.from(Array(pagination.itemsPerPage).keys()).map((idx) => (
                <TableRow key={idx}>
                  {selectable && (
                    <TableCell className="w-10">
                      <Skeleton className="size-4 rounded-[4px]" />
                    </TableCell>
                  )}
                  {visibleColumns.map((column, colIdx) => (
                    <TableCell key={column.label}>
                      <Skeleton
                        className={cn(
                          "h-5 rounded-full",
                          column.align === "right"
                            ? "ml-auto w-10"
                            : SKELETON_WIDTHS[colIdx % SKELETON_WIDTHS.length],
                        )}
                      />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            : data.map((item, idx) => {
                const key = getKey(item, idx);
                const isSelected = selectable && selectedKeys.includes(key);

                return (
                  <TableRow
                    key={key}
                    className={cn(
                      isSelected && "bg-primary/5 hover:bg-primary/8",
                    )}
                  >
                    {selectable && (
                      <TableCell className="w-10">
                        <Checkbox
                          aria-label="Select row"
                          checked={isSelected}
                          onCheckedChange={() => toggleRow(key)}
                        />
                      </TableCell>
                    )}
                    {visibleColumns.map((column) => (
                      <TableCell
                        key={column.label}
                        className={cn(
                          column.align === "right" &&
                            "pr-5 text-right tabular-nums last:pr-5",
                        )}
                      >
                        {column.render(item)}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
        </TableBody>
      </Table>
      {!isLoading && <Pagination />}
    </>
  );
};
