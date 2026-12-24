"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Mail } from "lucide-react";
import { use } from "react";

import { Badge } from "@/components/ui";
import { EMAIL_STATUSES, EMAIL_TYPES } from "@/constants/emails";
import { PaginationContext } from "@/context";
import { useTRPC } from "@/trpc/react";
import {
  getEmailsTableInput,
  useDebouncedSearchQuery,
  useEmailFilters,
} from "@/utils/dashboard";

import {
  ActiveFilter,
  DateCell,
  FilterSelect,
  getTableEmptyState,
  TableColumn,
  TableShell,
  useSyncTotalItems,
} from "../shared";

const statusVariants = {
  sent: "secondary",
  failed: "destructive",
  skipped: "outline",
} as const;

const toOptions = <T extends string>(values: readonly T[]) =>
  values.map((value) => ({ value, label: value }));

export const EmailsTable = () => {
  const api = useTRPC();
  const { pagination, sort } = use(PaginationContext)!;
  const search = useDebouncedSearchQuery();
  const {
    emailType,
    setEmailType,
    clearEmailType,
    emailStatus,
    setEmailStatus,
    clearEmailStatus,
  } = useEmailFilters();

  const {
    data: emails,
    isLoading,
    isFetching,
    error,
  } = useQuery(
    api.authorized.email.getEmails.queryOptions(
      getEmailsTableInput({
        query: search.debouncedQuery,
        sort,
        pagination,
        emailType,
        emailStatus,
      }),
      { placeholderData: keepPreviousData },
    ),
  );

  useSyncTotalItems(emails?.pagination?.hitsCount, { trigger: emails });

  type EmailItem = NonNullable<typeof emails>["results"][number];

  const columns: TableColumn<EmailItem>[] = [
    {
      label: "Recipient",
      render: ({ recipient }) => recipient,
    },
    {
      label: "Type",
      sortKey: "type",
      render: ({ type }) => type,
    },
    {
      label: "Subject",
      sortKey: "subject",
      render: ({ subject }) => subject,
      defaultHidden: true,
    },
    {
      label: "Status",
      sortKey: "status",
      render: ({ status }) => (
        <Badge variant={statusVariants[status]}>{status}</Badge>
      ),
    },
    {
      label: "Error",
      render: ({ error }) =>
        error ? (
          <p className="line-clamp-2 max-w-md whitespace-normal">{error}</p>
        ) : (
          <span className="text-muted-foreground">-</span>
        ),
    },
    {
      label: "Sent at",
      sortKey: "createdAt",
      render: ({ createdAt }) => <DateCell date={createdAt} />,
    },
  ];

  const isFiltered = !!(search.debouncedQuery || emailType || emailStatus);

  return (
    <TableShell
      search={search}
      searchPlaceholder="Exact email address"
      storageKey="emails"
      error={error}
      filters={
        <>
          <FilterSelect
            label="Filter by type"
            allLabel="All types"
            options={toOptions(EMAIL_TYPES)}
            value={emailType}
            onChange={setEmailType}
          />
          <FilterSelect
            label="Filter by status"
            allLabel="All statuses"
            options={toOptions(EMAIL_STATUSES)}
            value={emailStatus}
            onChange={setEmailStatus}
          />
        </>
      }
      activeFilters={
        <>
          {emailType && (
            <ActiveFilter
              content={<>Type: {emailType}</>}
              onClear={clearEmailType}
            />
          )}
          {emailStatus && (
            <ActiveFilter
              content={<>Status: {emailStatus}</>}
              onClear={clearEmailStatus}
            />
          )}
        </>
      }
      isLoading={isLoading}
      isFetching={isFetching}
      columns={columns}
      data={emails?.results ?? []}
      emptyState={
        isFiltered
          ? getTableEmptyState({
              entity: "email",
              isFiltered: true,
              hasQuery: false,
              onClear: () => {
                search.clearQuery();
                clearEmailType();
                clearEmailStatus();
              },
            })
          : {
              icon: Mail,
              title: "No emails yet",
              description:
                "Verification and password reset emails will appear here. Entries are kept for 30 days.",
            }
      }
    />
  );
};
