"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { ScrollText } from "lucide-react";
import Link from "next/link";
import { use } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import {
  getDashboardArticlePath,
  getDashboardRecipePath,
} from "@/config/paths";
import { PaginationContext } from "@/context";
import { api } from "@/trpc/react";
import {
  getAuditTableInput,
  useAuditFilters,
  useDebouncedSearchQuery,
  useReplaceSearchParams,
} from "@/utils/dashboard";

import {
  ActiveFilter,
  DateCell,
  getTableEmptyState,
  TableColumn,
  TableShell,
  useSyncTotalItems,
} from "../shared";

// Readable labels for actions whose procedure path isn't self-explanatory.
const ACTION_LABELS: Record<string, string> = {
  "comment.deleteCommentsByUser": "Deleted all comments by user",
  "comment.deleteComments": "Deleted comments",
  "user.setUserRole": "Changed role",
  "user.deleteUser": "Deleted user",
  "user.sendEmail": "Sent email to user",
  "user.resendVerification": "Resent verification email",
  "user.deleteStaleUnverified": "Deleted unverified users",
  "email.sendTest": "Sent test email",
  "media.deleteMedia": "Deleted media",
  "home.updateSections": "Updated home page",
  "navigation.updateNavigation": "Updated navigation",
  "seo.updateSeoConfig": "Updated SEO",
  "recipe.bulkAddCategory": "Added category to recipes",
  "recipe.bulkAddCuisine": "Added cuisine to recipes",
};

const ENTITY_TYPES = {
  recipe: "Recipe",
  article: "Article",
  category: "Category",
  cuisine: "Cuisine",
  comment: "Comment",
  user: "User",
  media: "Media",
  navigation: "Navigation",
  home: "Home page",
  seo: "SEO",
  email: "Email",
};

const ALL = "all";

const getEditPath = (entityType: string, entityId: string | null) => {
  const id = Number(entityId);
  if (!Number.isInteger(id) || id <= 0) return null;
  if (entityType === "recipe") return getDashboardRecipePath(id);
  if (entityType === "article") return getDashboardArticlePath(id);
  return null;
};

const getEntityLabel = (entityType: string) =>
  ENTITY_TYPES[entityType as keyof typeof ENTITY_TYPES] ?? entityType;

export const AuditTable = () => {
  const { pagination, sort } = use(PaginationContext)!;
  const search = useDebouncedSearchQuery();
  const {
    userId,
    setUserId,
    clearUserId,
    entityType,
    setEntityType,
    clearEntityType,
  } = useAuditFilters();

  const {
    data: entries,
    isLoading,
    isFetching,
    error,
  } = api.authorized.audit.getEntries.useQuery(
    getAuditTableInput({
      query: search.debouncedQuery,
      sort,
      pagination,
      userId,
      entityType,
    }),
    { placeholderData: keepPreviousData },
  );
  const { data: users } = api.authorized.audit.getUsers.useQuery();
  const replaceSearchParams = useReplaceSearchParams();

  useSyncTotalItems(entries?.pagination?.hitsCount, { trigger: entries });

  type AuditItem = NonNullable<typeof entries>["results"][number];

  const columns: TableColumn<AuditItem>[] = [
    {
      label: "Who",
      render: ({ user }) =>
        user?.name ?? (
          <span className="text-muted-foreground">Deleted user</span>
        ),
    },
    {
      label: "Action",
      render: ({ action }) => (
        <span title={action}>{ACTION_LABELS[action] ?? action}</span>
      ),
    },
    {
      label: "Entity",
      render: ({ entityType, entityId, summary }) => {
        const name = summary?.title ?? summary?.name ?? summary?.slug;
        const text = [
          getEntityLabel(entityType),
          name ? `"${name}"` : entityId && `#${entityId}`,
          Array.isArray(summary?.ids) && `(${summary.ids.length})`,
        ]
          .filter(Boolean)
          .join(" ");
        const href = getEditPath(entityType, entityId);

        return href ? (
          <Link
            href={href}
            className="hover:text-primary underline-offset-4 hover:underline"
          >
            {text}
          </Link>
        ) : (
          text
        );
      },
    },
    {
      label: "Details",
      render: ({ summary }) =>
        summary?.status ??
        summary?.role ?? <span className="text-muted-foreground">-</span>,
      defaultHidden: true,
    },
    {
      label: "When",
      render: ({ createdAt }) => <DateCell date={createdAt} />,
    },
  ];

  const selectedUser = users?.find(({ id }) => id === userId);
  const isFiltered = !!(search.debouncedQuery || userId || entityType);

  return (
    <TableShell
      search={search}
      searchPlaceholder="Search actions"
      storageKey="audit"
      error={error}
      filters={
        <>
          <Select
            value={userId ?? ALL}
            onValueChange={(next) => setUserId(next === ALL ? undefined : next)}
          >
            <SelectTrigger className="bg-card w-44" aria-label="Filter by user">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card">
              <SelectItem value={ALL}>All users</SelectItem>
              {users?.map(({ id, name, email }) => (
                <SelectItem key={id} value={id}>
                  {name ?? email}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={entityType ?? ALL}
            onValueChange={(next) =>
              setEntityType(next === ALL ? undefined : next)
            }
          >
            <SelectTrigger
              className="bg-card w-40"
              aria-label="Filter by entity type"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card">
              <SelectItem value={ALL}>All entities</SelectItem>
              {Object.entries(ENTITY_TYPES).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
      activeFilters={
        <>
          {userId && (
            <ActiveFilter
              content={
                <>User: {selectedUser?.name ?? selectedUser?.email ?? userId}</>
              }
              onClear={clearUserId}
            />
          )}
          {entityType && (
            <ActiveFilter
              content={<>Entity: {getEntityLabel(entityType)}</>}
              onClear={clearEntityType}
            />
          )}
        </>
      }
      isLoading={isLoading}
      isFetching={isFetching}
      columns={columns}
      data={entries?.results ?? []}
      emptyState={
        isFiltered
          ? getTableEmptyState({
              entity: "entry",
              isFiltered: true,
              onClear: () =>
                replaceSearchParams((params) => {
                  for (const key of ["q", "user", "entity", "page"])
                    params.delete(key);
                }),
            })
          : {
              icon: ScrollText,
              title: "No editor actions yet",
              description:
                "Changes editors make in the dashboard will be listed here.",
            }
      }
    />
  );
};
