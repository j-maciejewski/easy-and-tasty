"use client";

import { Eye, EyeOff, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { use, useEffect, useMemo, useState } from "react";

import { DataTable } from "@/components/dashboard/DataTable";
import { ErrorCatcher } from "@/components/dashboard/ErrorCatcher";
import { HomeSectionsEditor } from "@/components/dashboard/HomeSectionsEditor";
import { SeoContent } from "@/components/dashboard/seo";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getDashboardArticlePath,
  getDashboardArticleStatsPath,
} from "@/config/paths";
import { PaginationContext } from "@/context/PaginationProvider";
import { api } from "@/trpc/react";
import { useArticlesActions } from "@/utils/dashboard/useArticlesActions";
import { useColumnsToggler } from "@/utils/dashboard/useColumnsToggler";
import { useModalAction } from "@/utils/dashboard/useModalAction";
import { useWithReturnTo } from "@/utils/dashboard/useReturnTo";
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

export const ArticlesTable = () => {
  const [isHomeSectionsOpen, setHomeSectionsOpen] = useState(false);
  const [isSeoOpen, setSeoOpen] = useState(false);
  const { query, setQuery, debouncedQuery, clearQuery } =
    useDebouncedSearchQuery();
  const { status, setStatus, clearStatus } = useStatusFilter();
  const { sort, pagination, setTotalItemsCount, handleChangePage } =
    use(PaginationContext)!;

  const {
    data: pages,
    isLoading,
    error,
    refetch,
  } = api.authorized.article.getArticles.useQuery();

  const { action, setAction, clearAction } = useModalAction<ModalAction>();
  const router = useRouter();
  const withReturnTo = useWithReturnTo();
  const openEditor = (id: number | "new") =>
    router.push(withReturnTo(getDashboardArticlePath(id)));

  const {
    handleDeleteArticle,
    handlePublishArticle,
    handleUnpublishArticle,
    handleBulkSetPublishedArticles,
    handleBulkDeleteArticles,
  } = useArticlesActions();

  const { selectedKeys, setSelectedKeys, clearSelection } = useRowSelection([
    pagination.currentPage,
    pagination.itemsPerPage,
    sort.key,
    sort.order,
    debouncedQuery,
    status,
  ]);

  const onBulkSuccess = () => {
    clearSelection();
    refetch();
  };

  type PageItem = NonNullable<typeof pages>[number];

  const columns: TableColumn<PageItem>[] = [
    {
      label: "Title",
      sortKey: "title",
      render: (page) => page.title,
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
      label: "Status",
      render: ({ publishedAt }) => <StatusBadge isPublished={!!publishedAt} />,
    },
    {
      label: "Created at",
      sortKey: "createdAt",
      render: (page) => <DateCell date={page.createdAt} />,
      defaultHidden: true,
    },
    {
      label: "Updated at",
      sortKey: "updatedAt",
      render: (page) => <DateCell date={page.updatedAt} />,
      defaultHidden: true,
    },
    {
      label: "Published at",
      sortKey: "publishedAt",
      render: (page) => <DateCell date={page.publishedAt} />,
      defaultHidden: true,
    },
    {
      label: "Actions",
      render: (page) => (
        <TableDropdownActions
          actions={[
            {
              label: "Edit Article",
              onClick: () => openEditor(page.id),
            },
            {
              label: "View Stats",
              onClick: () =>
                router.push(
                  withReturnTo(getDashboardArticleStatsPath(page.id)),
                ),
            },
            page.publishedAt
              ? {
                  label: "Unpublish Article",
                  onClick: () => setAction({ type: "unpublish", id: page.id }),
                }
              : {
                  label: "Publish Article",
                  onClick: () => setAction({ type: "publish", id: page.id }),
                },
            {
              label: "Delete Article",
              onClick: () => setAction({ type: "delete", id: page.id }),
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
    "articles",
  );

  const clearFilters = () => {
    clearQuery();
    clearStatus();
  };

  const filteredPages = useMemo(() => {
    if (!pages) return [];

    const filteredPages = searchItems(
      pages.filter(({ publishedAt }) => matchesStatus(publishedAt, status)),
      ["title", "slug", "description"],
      debouncedQuery,
    );

    return sortItems(filteredPages, sort.key as keyof PageItem, sort.order);
  }, [debouncedQuery, status, pages, sort.key, sort.order]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: explanation
  useEffect(() => {
    if (!pages) return;

    setTotalItemsCount(filteredPages.length);

    if (
      pagination.currentPage > 1 &&
      (pagination.currentPage - 1) * pagination.itemsPerPage >=
        filteredPages.length
    )
      handleChangePage(1);
  }, [filteredPages.length, pages]);

  return (
    <ErrorCatcher errors={[error] as (Error | null)[]}>
      <div>
        <TableToolbar
          search={
            <SearchBar
              placeholder="Search articles..."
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
              <Button
                variant="outline"
                onClick={() => setHomeSectionsOpen(true)}
              >
                Home sections
              </Button>
              <Button variant="outline" onClick={() => setSeoOpen(true)}>
                Static pages SEO
              </Button>
              <AddButton onClick={() => openEditor("new")} />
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
          isLoading={isLoading}
          hiddenColumns={hiddenColumns}
          columns={columns}
          data={filteredPages.slice(
            (pagination.currentPage - 1) * pagination.itemsPerPage,
            pagination.currentPage * pagination.itemsPerPage,
          )}
          getRowKey={({ id }) => id}
          selectable
          selectedKeys={selectedKeys}
          onSelectionChange={setSelectedKeys}
          emptyState={getTableEmptyState({
            entity: "article",
            isFiltered: !!debouncedQuery || !!status,
            hasQuery: !!debouncedQuery && !status,
            onClear: clearFilters,
            onAdd: () => openEditor("new"),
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
                handleBulkSetPublishedArticles(
                  selectedKeys,
                  true,
                  onBulkSuccess,
                ),
            },
            {
              label: "Unpublish",
              icon: EyeOff,
              onClick: () =>
                handleBulkSetPublishedArticles(
                  selectedKeys,
                  false,
                  onBulkSuccess,
                ),
            },
            {
              label: "Delete",
              icon: Trash2,
              variant: "destructive",
              confirm: {
                title: `Delete ${selectedKeys.length} ${selectedKeys.length === 1 ? "article" : "articles"}?`,
                description: "This action cannot be undone.",
              },
              onClick: () =>
                handleBulkDeleteArticles(selectedKeys, onBulkSuccess),
            },
          ]}
        />

        <TableModals
          action={action}
          onClose={clearAction}
          config={{
            publish: {
              title: "Publish article?",
              onConfirm: async (action) => {
                await handlePublishArticle(action.id);
                await refetch();
              },
            },
            unpublish: {
              title: "Unpublish article?",
              onConfirm: async (action) => {
                await handleUnpublishArticle(action.id);
                await refetch();
              },
            },
            delete: {
              title: "Delete article?",
              description: "This action cannot be undone.",
              onConfirm: async (action) => {
                await handleDeleteArticle(action.id);
                await refetch();
              },
            },
          }}
        />

        <Dialog open={isHomeSectionsOpen} onOpenChange={setHomeSectionsOpen}>
          <DialogContent className="max-h-[calc(100%-4rem)] overflow-auto sm:max-w-4xl">
            <DialogHeader>
              <DialogTitle>Home Sections</DialogTitle>
              <DialogDescription>
                Manage the sections shown on the home page.
              </DialogDescription>
            </DialogHeader>
            <HomeSectionsEditor inModal />
          </DialogContent>
        </Dialog>

        <Dialog open={isSeoOpen} onOpenChange={setSeoOpen}>
          <DialogContent className="max-h-[calc(100%-4rem)] overflow-auto sm:max-w-3xl">
            <DialogHeader>
              <DialogTitle>Static Pages SEO</DialogTitle>
              <DialogDescription>
                Edit SEO metadata for static pages.
              </DialogDescription>
            </DialogHeader>
            <SeoContent />
          </DialogContent>
        </Dialog>
      </div>
    </ErrorCatcher>
  );
};
