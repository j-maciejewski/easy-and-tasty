"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Flag } from "lucide-react";
import Link from "next/link";
import { use } from "react";

import { GenericConfirmModal } from "@/components/dashboard/modals";
import { getDashboardRecipePath, Path } from "@/config/paths";
import { REPORT_REASON_LABELS, REPORT_STATUSES } from "@/constants/reports";
import { PaginationContext } from "@/context";
import { cn } from "@/lib/utils";
import { type RouterOutputs, useTRPC } from "@/trpc/react";
import { capitalize } from "@/utils";
import {
  getReportsTableInput,
  useDebouncedSearchQuery,
  useModalAction,
  useReplaceSearchParams,
  useReportStatusFilter,
  useReportsActions,
  useWithReturnTo,
} from "@/utils/dashboard";

import {
  ActiveFilter,
  DateCell,
  FilterSelect,
  getTableEmptyState,
  TableColumn,
  TableDropdownActions,
  TableShell,
  useSyncTotalItems,
} from "../shared";

type Report =
  RouterOutputs["authorized"]["report"]["getReports"]["results"][number];

const linkClassName = "hover:text-primary underline underline-offset-4";

export const ReportsTable = () => {
  const api = useTRPC();
  const { pagination, sort } = use(PaginationContext)!;
  const search = useDebouncedSearchQuery();
  const { status, setStatus, clearStatus } = useReportStatusFilter();
  const replaceSearchParams = useReplaceSearchParams();
  const withReturnTo = useWithReturnTo();
  const { action, setAction, clearAction } = useModalAction<{
    type: "delete";
    id: number;
  }>();
  const { handleResolve, handleReopen, handleDelete } = useReportsActions();

  const {
    data: reports,
    isLoading,
    isFetching,
    error,
  } = useQuery(
    api.authorized.report.getReports.queryOptions(
      getReportsTableInput({
        query: search.debouncedQuery,
        sort,
        pagination,
        reportStatus: status,
      }),
      { placeholderData: keepPreviousData },
    ),
  );

  useSyncTotalItems(reports?.pagination.hitsCount, { trigger: reports });

  const columns: TableColumn<Report>[] = [
    {
      label: "Recipe",
      sortKey: "recipe",
      render: ({ recipe }) => (
        <div className="max-w-xs min-w-40 whitespace-normal">
          <p className="font-medium">{recipe.title}</p>
          <p className="mt-1 flex gap-3 text-sm">
            {recipe.publishedAt && (
              <Link
                href={`${Path.RECIPE}/${recipe.slug}`}
                target="_blank"
                rel="noopener"
                aria-label={`View ${recipe.title}`}
                className={linkClassName}
              >
                View
              </Link>
            )}
            <Link
              href={withReturnTo(getDashboardRecipePath(recipe.id))}
              aria-label={`Edit ${recipe.title}`}
              className={linkClassName}
            >
              Edit
            </Link>
          </p>
        </div>
      ),
    },
    {
      label: "Reason",
      sortKey: "reason",
      render: ({ reason }) =>
        reason ? (
          REPORT_REASON_LABELS[reason]
        ) : (
          <span className="text-muted-foreground">-</span>
        ),
    },
    {
      label: "Message",
      render: ({ message }) => (
        <p className="max-w-md min-w-56 wrap-anywhere whitespace-pre-wrap">
          {message}
        </p>
      ),
    },
    {
      label: "Reported",
      sortKey: "createdAt",
      render: ({ createdAt }) => <DateCell date={createdAt} />,
    },
    {
      label: "Status",
      sortKey: "status",
      render: ({ resolvedAt }) => (
        <span
          className={cn(
            "font-medium",
            resolvedAt ? "text-success" : "text-muted-foreground",
          )}
        >
          {resolvedAt ? "Resolved" : "Open"}
        </span>
      ),
    },
    {
      label: "Actions",
      render: ({ id, recipe, resolvedAt }) => (
        <TableDropdownActions
          label={`report on ${recipe.title}`}
          actions={[
            resolvedAt
              ? { label: "Reopen", onClick: () => handleReopen(id) }
              : {
                  label: "Mark as resolved",
                  onClick: () => handleResolve(id),
                },
            {
              label: "Delete report",
              onClick: () => setAction({ type: "delete", id }),
              variant: "destructive",
            },
          ]}
        />
      ),
    },
  ];

  return (
    <TableShell
      search={search}
      searchPlaceholder="Search reports"
      storageKey="reports"
      error={error}
      filters={
        <FilterSelect
          label="Filter by status"
          allLabel="All statuses"
          options={REPORT_STATUSES.map((value) => ({
            value,
            label: capitalize(value),
          }))}
          value={status}
          onChange={setStatus}
        />
      }
      activeFilters={
        status && (
          <ActiveFilter
            content={<>Status: {capitalize(status)}</>}
            onClear={clearStatus}
          />
        )
      }
      isLoading={isLoading}
      isFetching={isFetching}
      columns={columns}
      data={reports?.results ?? []}
      emptyState={
        search.debouncedQuery || status
          ? getTableEmptyState({
              entity: "report",
              isFiltered: true,
              hasQuery: !!search.debouncedQuery,
              onClear: () =>
                replaceSearchParams((params) => {
                  for (const key of ["q", "status", "page"]) params.delete(key);
                }),
            })
          : {
              icon: Flag,
              title: "No reports yet",
              description:
                "Mistakes readers report on recipe pages will appear here.",
            }
      }
    >
      <GenericConfirmModal
        open={action?.type === "delete"}
        title="Delete report?"
        description="The report will be permanently removed. This action cannot be undone."
        confirmText="Delete"
        confirmVariant="destructive"
        handleClose={clearAction}
        handleConfirm={async () => {
          if (action) await handleDelete(action.id);
        }}
      />
    </TableShell>
  );
};
