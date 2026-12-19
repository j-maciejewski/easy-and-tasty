"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { Mail } from "lucide-react";
import { use } from "react";

import {
  Badge,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { PaginationContext } from "@/context";
import { api } from "@/trpc/react";
import {
  EMAIL_STATUSES,
  EMAIL_TYPES,
  getEmailsTableInput,
  useDebouncedSearchQuery,
  useEmailFilters,
} from "@/utils/dashboard";

import {
  ActiveFilter,
  DateCell,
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

interface FilterSelectProps<T extends string> {
  label: string;
  allLabel: string;
  options: readonly T[];
  value: T | undefined;
  onChange: (value: T | undefined) => void;
}

const FilterSelect = <T extends string>({
  label,
  allLabel,
  options,
  value,
  onChange,
}: FilterSelectProps<T>) => (
  <Select
    value={value ?? "all"}
    onValueChange={(next) => onChange(next === "all" ? undefined : (next as T))}
  >
    <SelectTrigger className="bg-card w-40" aria-label={label}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent className="bg-card">
      <SelectItem value="all">{allLabel}</SelectItem>
      {options.map((option) => (
        <SelectItem key={option} value={option}>
          {option}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

export const EmailsTable = () => {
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
  } = api.authorized.email.getEmails.useQuery(
    getEmailsTableInput({
      query: search.debouncedQuery,
      sort,
      pagination,
      emailType,
      emailStatus,
    }),
    { placeholderData: keepPreviousData },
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
            options={EMAIL_TYPES}
            value={emailType}
            onChange={setEmailType}
          />
          <FilterSelect
            label="Filter by status"
            allLabel="All statuses"
            options={EMAIL_STATUSES}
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
