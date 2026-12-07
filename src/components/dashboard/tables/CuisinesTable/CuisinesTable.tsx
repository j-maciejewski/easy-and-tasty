"use client";

import { Eye, EyeOff, Trash2 } from "lucide-react";
import { use, useEffect, useMemo } from "react";

import { DataTable } from "@/components/dashboard/DataTable";
import { CuisineForm } from "@/components/dashboard/forms/CuisineForm";
import { CuisinesContext } from "@/context/CuisinesProvider";
import { PaginationContext } from "@/context/PaginationProvider";
import { useColumnsToggler } from "@/utils/dashboard/useColumnsToggler";
import { useCuisinesActions } from "@/utils/dashboard/useCuisinesActions";
import { useModalAction } from "@/utils/dashboard/useModalAction";
import { useRowSelection } from "@/utils/dashboard/useRowSelection";
import { useDebouncedSearchQuery } from "@/utils/dashboard/useSearchQuery";
import {
  matchesStatus,
  useStatusFilter,
} from "@/utils/dashboard/useStatusFilter";
import { searchItems } from "@/utils/searchItems";
import { sortItems } from "@/utils/sortItems";

import {
  ActiveFilter,
  AddButton,
  BulkActionsBar,
  ColumnsToggler,
  DateCell,
  getTableEmptyState,
  ModalAction,
  SearchBar,
  SlugCell,
  StatusBadge,
  StatusFilter,
  TableColumn,
  TableDropdownActions,
  TableModals,
  TableToolbar,
} from "../shared";

export const CuisinesTable = () => {
  const { query, setQuery, debouncedQuery, clearQuery } =
    useDebouncedSearchQuery();
  const { status, setStatus, clearStatus } = useStatusFilter();
  const { sort, pagination, setTotalItemsCount, handleChangePage } =
    use(PaginationContext)!;
  const { cuisines, cuisinesLoading, refreshCuisines } = use(CuisinesContext)!;

  const { action, setAction, clearAction } = useModalAction<ModalAction>();

  const {
    handleDeleteCuisine,
    handlePublishCuisine,
    handleUnpublishCuisine,
    handleBulkSetPublishedCuisines,
    handleBulkDeleteCuisines,
  } = useCuisinesActions();

  const { selectedKeys, setSelectedKeys, clearSelection } = useRowSelection([
    pagination.currentPage,
    pagination.itemsPerPage,
    sort.key,
    sort.order,
    debouncedQuery,
    status,
  ]);

  const columns: TableColumn<CuisineWithCount>[] = [
    {
      label: "Name",
      sortKey: "name",
      render: ({ name }) => name,
    },
    {
      label: "Slug",
      sortKey: "slug",
      render: ({ slug }) => <SlugCell slug={slug} />,
    },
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
    {
      label: "Status",
      render: ({ publishedAt }) => <StatusBadge isPublished={!!publishedAt} />,
    },
    {
      label: "Published at",
      sortKey: "publishedAt",
      render: ({ publishedAt }) => <DateCell date={publishedAt} />,
      defaultHidden: true,
    },
    {
      label: "Actions",
      render: ({ id, publishedAt }) => (
        <TableDropdownActions
          actions={[
            {
              label: "Edit Cuisine",
              onClick: () => setAction({ type: "edit", id }),
            },
            publishedAt
              ? {
                  label: "Unpublish Cuisine",
                  onClick: () => setAction({ type: "unpublish", id }),
                }
              : {
                  label: "Publish Cuisine",
                  onClick: () => setAction({ type: "publish", id }),
                },
            {
              label: "Delete Cuisine",
              onClick: () => setAction({ type: "delete", id }),
              variant: "destructive",
            },
          ]}
        />
      ),
    },
  ];

  const { hiddenColumns, toggleColumn } = useColumnsToggler(
    columns
      .filter(({ defaultHidden }) => defaultHidden)
      .map(({ label }) => label),
    "cuisines",
  );

  const clearFilters = () => {
    clearQuery();
    clearStatus();
  };

  const filteredCuisines = useMemo(() => {
    if (!cuisines) return [];

    const filteredCuisines = searchItems(
      [...cuisines.values()].filter(({ publishedAt }) =>
        matchesStatus(publishedAt, status),
      ),
      ["name", "slug", "description"],
      debouncedQuery,
    );

    return sortItems(
      filteredCuisines,
      sort.key as keyof CuisineWithCount,
      sort.order,
    );
  }, [debouncedQuery, status, cuisines, sort.key, sort.order]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: explanation
  useEffect(() => {
    if (cuisinesLoading) return;

    setTotalItemsCount(filteredCuisines.length);

    if (
      pagination.currentPage > 1 &&
      (pagination.currentPage - 1) * pagination.itemsPerPage >=
        filteredCuisines.length
    )
      handleChangePage(1);
  }, [filteredCuisines.length, cuisinesLoading]);

  return (
    <div>
      <TableToolbar
        search={
          <SearchBar
            placeholder="Search cuisines..."
            value={query}
            onChange={setQuery}
          />
        }
        filters={<StatusFilter value={status} onChange={setStatus} />}
        actions={
          <>
            <ColumnsToggler
              columnNames={columns.map(({ label }) => label)}
              hiddenColumns={hiddenColumns}
              toggleColumn={toggleColumn}
            />
            <AddButton onClick={() => setAction({ type: "add" })} />
          </>
        }
      />
      <div className="mb-6 flex flex-wrap gap-2 empty:hidden">
        {debouncedQuery && (
          <ActiveFilter
            content={<>Query: {debouncedQuery}</>}
            onClear={clearQuery}
          />
        )}
        {status && (
          <ActiveFilter
            content={
              <>Status: {status === "published" ? "Published" : "Draft"}</>
            }
            onClear={clearStatus}
          />
        )}
      </div>

      <DataTable
        isLoading={cuisinesLoading}
        hiddenColumns={hiddenColumns}
        columns={columns}
        data={filteredCuisines.slice(
          (pagination.currentPage - 1) * pagination.itemsPerPage,
          pagination.currentPage * pagination.itemsPerPage,
        )}
        getRowKey={({ id }) => id}
        selectable
        selectedKeys={selectedKeys}
        onSelectionChange={setSelectedKeys}
        emptyState={getTableEmptyState({
          entity: "cuisine",
          isFiltered: !!debouncedQuery || !!status,
          hasQuery: !!debouncedQuery && !status,
          onClear: clearFilters,
          onAdd: () => setAction({ type: "add" }),
        })}
      />

      <BulkActionsBar
        count={selectedKeys.length}
        onClear={clearSelection}
        actions={[
          {
            label: "Publish",
            icon: Eye,
            onClick: () =>
              handleBulkSetPublishedCuisines(
                selectedKeys,
                true,
                clearSelection,
              ),
          },
          {
            label: "Unpublish",
            icon: EyeOff,
            onClick: () =>
              handleBulkSetPublishedCuisines(
                selectedKeys,
                false,
                clearSelection,
              ),
          },
          {
            label: "Delete",
            icon: Trash2,
            variant: "destructive",
            confirm: {
              title: `Delete ${selectedKeys.length} ${selectedKeys.length === 1 ? "cuisine" : "cuisines"}?`,
              description:
                "Recipes using them will be untagged, not deleted. This action cannot be undone.",
            },
            onClick: () =>
              handleBulkDeleteCuisines(selectedKeys, clearSelection),
          },
        ]}
      />

      <TableModals
        action={action}
        onClose={clearAction}
        config={{
          form: {
            addTitle: "New cuisine",
            editTitle: "Edit cuisine",
            form: CuisineForm,
            getFormProps: (action) => ({ cuisineId: action.id }),
          },
          publish: {
            title: "Publish cuisine?",
            onConfirm: (action) => {
              handlePublishCuisine(action.id);
              refreshCuisines();
            },
          },
          unpublish: {
            title: "Unpublish cuisine?",
            onConfirm: (action) => {
              handleUnpublishCuisine(action.id);
              refreshCuisines();
            },
          },
          delete: {
            title: "Delete cuisine?",
            description:
              "Recipes using it will be untagged, not deleted. This action cannot be undone.",
            onConfirm: (action) => {
              handleDeleteCuisine(action.id);
              refreshCuisines();
            },
          },
        }}
      />
    </div>
  );
};
