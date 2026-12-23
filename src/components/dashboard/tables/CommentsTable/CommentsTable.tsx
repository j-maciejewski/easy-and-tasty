"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { MessageSquare } from "lucide-react";
import Link from "next/link";
import { use } from "react";

import { GenericConfirmModal } from "@/components/dashboard/modals";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui";
import { Path } from "@/config/paths";
import { PaginationContext } from "@/context";
import { useTRPC } from "@/trpc/react";
import {
  type CommentType,
  getCommentsTableInput,
  useCommentsActions,
  useCommentTypeFilter,
  useDebouncedSearchQuery,
  useModalAction,
} from "@/utils/dashboard";

import {
  DateCell,
  getTableEmptyState,
  TableColumn,
  TableDropdownActions,
  TableShell,
  useSyncTotalItems,
} from "../shared";

type CommentModalAction =
  | { type: "delete"; id: number; repliesCount: number }
  | { type: "deleteByUser"; userId: string; userName: string | null };

const getCommentTargetPath = (type: CommentType, slug: string) =>
  type === "recipe" ? `${Path.RECIPE}/${slug}` : `/${slug}`;

export const CommentsTable = () => {
  const api = useTRPC();
  const { pagination, sort } = use(PaginationContext)!;
  const search = useDebouncedSearchQuery();
  const { debouncedQuery, clearQuery } = search;
  const { type, setType } = useCommentTypeFilter();

  const { action, setAction, clearAction } =
    useModalAction<CommentModalAction>();

  const {
    data: comments,
    isLoading,
    isFetching,
    error,
  } = useQuery(
    api.authorized.comment.getComments.queryOptions(
      getCommentsTableInput({ query: debouncedQuery, sort, pagination, type }),
      { placeholderData: keepPreviousData },
    ),
  );

  const { handleDeleteComment, handleDeleteCommentsByUser } =
    useCommentsActions();

  useSyncTotalItems(comments?.pagination?.hitsCount, { trigger: comments });

  type CommentItem = NonNullable<typeof comments>["results"][number];

  const columns: TableColumn<CommentItem>[] = [
    {
      label: "Comment",
      sortKey: "text",
      render: ({ text, parent, parentAuthor }) => (
        <div className="max-w-md whitespace-normal">
          {parent && (
            <p className="text-muted-foreground line-clamp-1 text-xs">
              Reply to {parentAuthor ?? "Anonymous"}: “{parent.text}”
            </p>
          )}
          <p className="line-clamp-2">{text}</p>
        </div>
      ),
    },
    {
      label: "On",
      sortKey: "target",
      render: ({ target }) => (
        <Link
          href={getCommentTargetPath(type, target.slug)}
          target="_blank"
          rel="noopener"
          className="hover:text-primary line-clamp-2 max-w-xs whitespace-normal underline-offset-4 hover:underline"
        >
          {target.title}
        </Link>
      ),
    },
    {
      label: "Author",
      sortKey: "author",
      render: ({ user }) =>
        user.name ?? <span className="text-muted-foreground">-</span>,
    },
    {
      label: "Likes",
      sortKey: "likes",
      align: "right",
      render: ({ likes }) => likes,
    },
    {
      label: "Posted",
      sortKey: "createdAt",
      render: ({ createdAt }) => <DateCell date={createdAt} />,
    },
    {
      label: "Actions",
      render: ({ id, target, user, parent, repliesCount }) => (
        <TableDropdownActions
          label={`${parent ? "reply" : "comment"} by ${user.name ?? "unknown user"} on ${target.title}`}
          actions={[
            {
              label: "View on site",
              onClick: () =>
                window.open(
                  getCommentTargetPath(type, target.slug),
                  "_blank",
                  "noopener",
                ),
            },
            {
              label: parent ? "Delete reply" : "Delete comment",
              onClick: () => setAction({ type: "delete", id, repliesCount }),
              variant: "destructive",
            },
            {
              label: "Delete all comments by this user",
              onClick: () =>
                setAction({
                  type: "deleteByUser",
                  userId: user.id,
                  userName: user.name,
                }),
              variant: "destructive",
            },
          ]}
        />
      ),
    },
  ];

  const typeLabel = type === "recipe" ? "recipe" : "article";

  return (
    <TableShell
      search={search}
      searchPlaceholder="Search comments"
      storageKey="comments"
      error={error}
      filters={
        <Tabs
          value={type}
          onValueChange={(value) => setType(value as CommentType)}
        >
          <TabsList aria-label="Comment type">
            <TabsTrigger value="recipe">Recipes</TabsTrigger>
            <TabsTrigger value="article">Articles</TabsTrigger>
          </TabsList>
        </Tabs>
      }
      isLoading={isLoading}
      isFetching={isFetching}
      columns={columns}
      data={comments?.results ?? []}
      emptyState={
        debouncedQuery
          ? getTableEmptyState({
              entity: "comment",
              isFiltered: true,
              onClear: clearQuery,
            })
          : {
              icon: MessageSquare,
              title: `No ${typeLabel} comments yet`,
              description: `Comments on ${typeLabel}s will appear here once readers start posting.`,
            }
      }
    >
      <GenericConfirmModal
        open={action?.type === "delete"}
        title="Delete comment?"
        description={`The comment${
          action?.type === "delete" && action.repliesCount > 0
            ? `, its replies (${action.repliesCount})`
            : ""
        } and its likes will be permanently removed. This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        handleClose={clearAction}
        handleConfirm={async () => {
          if (action?.type === "delete")
            await handleDeleteComment(type, action.id);
        }}
      />

      <GenericConfirmModal
        open={action?.type === "deleteByUser"}
        title={`Delete all ${typeLabel} comments by ${
          (action?.type === "deleteByUser" && action.userName) || "this user"
        }?`}
        description={`Every ${typeLabel} comment posted by this user, along with its likes and any replies to it by other people, will be permanently removed. This action cannot be undone.`}
        confirmText="Delete all"
        confirmVariant="destructive"
        handleClose={clearAction}
        handleConfirm={async () => {
          if (action?.type === "deleteByUser")
            await handleDeleteCommentsByUser(type, action.userId);
        }}
      />
    </TableShell>
  );
};
