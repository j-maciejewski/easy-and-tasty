"use client";

import { Eye, EyeOff, Trash2 } from "lucide-react";
import { type ReactNode, use } from "react";

import {
  GenericConfirmModal,
  GenericModal,
} from "@/components/dashboard/modals";
import { PaginationContext } from "@/context";
import { capitalize, countNoun } from "@/utils";
import {
  type PublishableActions,
  useDebouncedSearchQuery,
  useModalAction,
  useRowSelection,
  useStatusFilter,
} from "@/utils/dashboard";

import { ActiveFilter } from "./ActiveFilter";
import { AddButton } from "./AddButton";
import type { BulkAction } from "./BulkActionsBar";
import { BulkActionsBar } from "./BulkActionsBar";
import { DateCell } from "./DateCell";
import { getTableEmptyState } from "./EmptyState";
import { FilterSelect } from "./FilterSelect";
import { StatusBadge } from "./StatusBadge";
import { type TableAction, TableDropdownActions } from "./TableDropdownActions";
import { TableShell } from "./TableShell";
import type { ModalAction, TableColumn } from "./types";

export const slugColumn: TableColumn<{ slug: string }> = {
  label: "Slug",
  sortKey: "slug",
  render: ({ slug }) => <span className="text-muted-foreground">{slug}</span>,
};

/** Shows the slug under the title, so the slug column starts hidden */
export const titleColumns: TableColumn<{ title: string; slug: string }>[] = [
  {
    label: "Title",
    sortKey: "title",
    render: ({ title, slug }) => (
      <>
        <span className="block font-medium">{title}</span>
        <span className="text-muted-foreground block text-xs">/{slug}</span>
      </>
    ),
  },
  { ...slugColumn, defaultHidden: true },
];

export const statusColumn: TableColumn<{ publishedAt: unknown }> = {
  label: "Status",
  render: ({ publishedAt }) => <StatusBadge isPublished={!!publishedAt} />,
};

/** Articles and menus */
export const pageColumns: TableColumn<{
  title: string;
  slug: string;
  description: string;
  createdAt: Date;
  updatedAt: Date | null;
  publishedAt: Date | null;
}>[] = [
  ...titleColumns,
  {
    label: "Description",
    sortKey: "description",
    render: ({ description }) => (
      <p className="max-w-md min-w-56 whitespace-normal">{description}</p>
    ),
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
];

const statusOptions = [
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
] as const;

/** `filterDeps`: extra filter values whose change clears the row selection. */
export const usePublishableTable = (filterDeps: unknown[] = []) => {
  const search = useDebouncedSearchQuery();
  const statusFilter = useStatusFilter();
  const modal = useModalAction<ModalAction>();
  const { sort, pagination } = use(PaginationContext)!;
  const selection = useRowSelection([
    pagination.currentPage,
    pagination.itemsPerPage,
    sort.key,
    sort.order,
    search.debouncedQuery,
    statusFilter.status,
    ...filterDeps,
  ]);

  return { search, ...statusFilter, ...modal, sort, pagination, selection };
};

type PublishableRow = {
  id: number;
  publishedAt: Date | string | null;
} & ({ title: string } | { name: string });

const getRowLabel = (row: PublishableRow) =>
  "title" in row ? row.title : row.name;

interface PublishableTableProps<T extends PublishableRow> {
  table: ReturnType<typeof usePublishableTable>;
  noun: string;
  plural: string;
  actions: PublishableActions;
  columns: TableColumn<T>[];
  data: T[];
  isLoading: boolean;
  isFetching?: boolean;
  error?: unknown;
  /** Defaults to opening the add/edit form modal. */
  onAdd?: () => void;
  onEdit?: (id: number) => void;
  /** Row actions shown between "Edit" and "Publish"/"Unpublish". */
  rowActions?: (id: number) => TableAction[];
  /** Bulk actions shown between "Unpublish" and "Delete". */
  bulkActions?: BulkAction[];
  /** Filters shown after the status filter. */
  extraFilters?: {
    controls: ReactNode;
    active: ReactNode;
    isActive: boolean;
    clear: () => void;
  };
  deleteDescriptions?: { single: string; bulk: string };
  renderForm?: (id: number | undefined, onSubmit: () => void) => ReactNode;
}

const UNDOABLE = "This action cannot be undone.";

export const PublishableTable = <T extends PublishableRow>({
  table,
  noun,
  plural,
  actions,
  columns,
  data,
  isLoading,
  isFetching,
  error,
  onAdd,
  onEdit,
  rowActions,
  bulkActions = [],
  extraFilters,
  deleteDescriptions = { single: UNDOABLE, bulk: UNDOABLE },
  renderForm,
}: PublishableTableProps<T>) => {
  const { search, status, setStatus, clearStatus, action, setAction } = table;
  const { selectedKeys, setSelectedKeys, clearSelection } = table.selection;
  const Noun = capitalize(noun);

  const add = onAdd ?? (() => setAction({ type: "add" }));
  const edit = onEdit ?? ((id: number) => setAction({ type: "edit", id }));
  const count = selectedKeys.length;
  const isFiltered = !!status || !!extraFilters?.isActive;

  const allColumns: TableColumn<T>[] = [
    ...columns,
    {
      label: "Actions",
      render: (row) => (
        <TableDropdownActions
          label={getRowLabel(row)}
          actions={[
            { label: `Edit ${Noun}`, onClick: () => edit(row.id) },
            ...(rowActions?.(row.id) ?? []),
            row.publishedAt
              ? {
                  label: `Unpublish ${Noun}`,
                  onClick: () => setAction({ type: "unpublish", id: row.id }),
                }
              : {
                  label: `Publish ${Noun}`,
                  onClick: () => setAction({ type: "publish", id: row.id }),
                },
            {
              label: `Delete ${Noun}`,
              onClick: () => setAction({ type: "delete", id: row.id }),
              variant: "destructive",
            },
          ]}
        />
      ),
    },
  ];

  const confirmAction =
    action?.type === "add" || action?.type === "edit" ? undefined : action;
  // The row may have left the (filtered) list, so bulk actions mustn't include it
  const deselect = (id: number) => () =>
    setSelectedKeys(selectedKeys.filter((key) => key !== id));
  const confirmModal =
    confirmAction &&
    {
      publish: {
        title: `Publish ${noun}?`,
        confirmText: "Publish",
        handleConfirm: () =>
          actions.handlePublish(confirmAction.id, deselect(confirmAction.id)),
      },
      unpublish: {
        title: `Unpublish ${noun}?`,
        confirmText: "Unpublish",
        handleConfirm: () =>
          actions.handleUnpublish(confirmAction.id, deselect(confirmAction.id)),
      },
      delete: {
        title: `Delete ${noun}?`,
        description: deleteDescriptions.single,
        confirmText: "Delete",
        confirmVariant: "destructive" as const,
        handleConfirm: () =>
          actions.handleDelete(confirmAction.id, deselect(confirmAction.id)),
      },
    }[confirmAction.type];

  return (
    <TableShell
      search={search}
      searchPlaceholder={`Search ${plural}`}
      storageKey={plural}
      error={error}
      filters={
        <>
          <FilterSelect
            label="Filter by status"
            allLabel="All statuses"
            options={statusOptions}
            value={status}
            onChange={setStatus}
            className="w-36"
          />
          {extraFilters?.controls}
        </>
      }
      actions={<AddButton onClick={add} />}
      activeFilters={
        <>
          {status && (
            <ActiveFilter
              content={
                <>Status: {status === "published" ? "Published" : "Draft"}</>
              }
              onClear={clearStatus}
            />
          )}
          {extraFilters?.active}
        </>
      }
      isLoading={isLoading}
      isFetching={isFetching}
      columns={allColumns}
      data={data}
      selectable
      getRowLabel={getRowLabel}
      selectedKeys={selectedKeys}
      onSelectionChange={setSelectedKeys}
      emptyState={getTableEmptyState({
        entity: noun,
        entityPlural: plural,
        isFiltered: !!search.debouncedQuery || isFiltered,
        hasQuery: !!search.debouncedQuery && !isFiltered,
        onClear: () => {
          search.clearQuery();
          clearStatus();
          extraFilters?.clear();
        },
        onAdd: add,
      })}
    >
      <BulkActionsBar
        count={count}
        onClear={clearSelection}
        actions={[
          {
            label: "Publish",
            icon: Eye,
            onClick: () =>
              actions.handleBulkSetPublished(
                selectedKeys,
                true,
                clearSelection,
              ),
          },
          {
            label: "Unpublish",
            icon: EyeOff,
            onClick: () =>
              actions.handleBulkSetPublished(
                selectedKeys,
                false,
                clearSelection,
              ),
          },
          ...bulkActions,
          {
            label: "Delete",
            icon: Trash2,
            variant: "destructive",
            confirm: {
              title: `Delete ${countNoun(count, noun, plural)}?`,
              description: deleteDescriptions.bulk,
            },
            onClick: () =>
              actions.handleBulkDelete(selectedKeys, clearSelection),
          },
        ]}
      />

      {(action?.type === "add" || action?.type === "edit") && renderForm && (
        <GenericModal
          title={`${action.type === "add" ? "New" : "Edit"} ${noun}`}
          open
          handleClose={table.clearAction}
          content={renderForm(
            action.type === "edit" ? action.id : undefined,
            table.clearAction,
          )}
        />
      )}

      {confirmModal && (
        <GenericConfirmModal
          {...confirmModal}
          open
          handleClose={table.clearAction}
        />
      )}
    </TableShell>
  );
};
