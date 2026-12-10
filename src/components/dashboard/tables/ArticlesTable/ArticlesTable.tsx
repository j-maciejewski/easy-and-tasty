"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { Eye, EyeOff, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";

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
import { useStatusFilter } from "@/utils/dashboard/useStatusFilter";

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
    data: articles,
    isLoading,
    isFetching,
    error,
  } = api.authorized.article.getArticles.useQuery(
    {
      query: debouncedQuery,
      orderBy: sort.key ?? "createdAt",
      orderDir: sort.key ? sort.order : "desc",
      page: pagination.currentPage,
      limit: pagination.itemsPerPage,
      status,
    },
    { placeholderData: keepPreviousData },
  );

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

  type PageItem = NonNullable<typeof articles>["results"][number];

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

  // biome-ignore lint/correctness/useExhaustiveDependencies: explanation
  useEffect(() => {
    if (!articles) return;

    const { hitsCount } = articles.pagination;
    setTotalItemsCount(hitsCount);

    // Deleting the last row(s) of the last page leaves the current page empty;
    // jump to the last page that still has data.
    if (
      pagination.currentPage > 1 &&
      (pagination.currentPage - 1) * pagination.itemsPerPage >= hitsCount
    )
      handleChangePage(
        Math.max(1, Math.ceil(hitsCount / pagination.itemsPerPage)),
      );
  }, [articles]);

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
                className="bg-card"
                onClick={() => setHomeSectionsOpen(true)}
              >
                Home sections
              </Button>
              <Button
                variant="outline"
                className="bg-card"
                onClick={() => setSeoOpen(true)}
              >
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
          isFetching={isFetching}
          hiddenColumns={hiddenColumns}
          columns={columns}
          data={articles?.results ?? []}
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
                  clearSelection,
                ),
            },
            {
              label: "Unpublish",
              icon: EyeOff,
              onClick: () =>
                handleBulkSetPublishedArticles(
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
                title: `Delete ${selectedKeys.length} ${selectedKeys.length === 1 ? "article" : "articles"}?`,
                description: "This action cannot be undone.",
              },
              onClick: () =>
                handleBulkDeleteArticles(selectedKeys, clearSelection),
            },
          ]}
        />

        <TableModals
          action={action}
          onClose={clearAction}
          config={{
            publish: {
              title: "Publish article?",
              onConfirm: (action) => handlePublishArticle(action.id),
            },
            unpublish: {
              title: "Unpublish article?",
              onConfirm: (action) => handleUnpublishArticle(action.id),
            },
            delete: {
              title: "Delete article?",
              description: "This action cannot be undone.",
              onConfirm: (action) => handleDeleteArticle(action.id),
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
