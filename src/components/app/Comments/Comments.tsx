"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { flushSync } from "react-dom";

import { AuthDialogContent } from "@/components/auth_forms";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Dialog,
  DialogTrigger,
  Skeleton,
} from "@/components/ui";
import { type AvatarEmoji, DEFAULT_AVATAR } from "@/constants/avatars";
import { useSession } from "@/hooks";
import { cn } from "@/lib/utils";
import { countNoun } from "@/utils/countNoun";

import {
  CommentInput,
  type CommentToDelete,
  DeleteDialog,
  EditForm,
  Likes,
} from "./CommentParts";

// Longer threads start collapsed
const MAX_OPEN_REPLIES = 3;

const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "likes", label: "Most liked" },
] as const;
export type Sort = (typeof SORTS)[number]["value"];

interface Mutation<TInput> {
  mutate(input: TInput, options?: { onSuccess?: () => void }): void;
  isPending: boolean;
}

export interface CommentItem {
  id: number;
  text: string;
  createdAt: Date;
  updatedAt: Date | null;
  likesCount: number;
  isLikedByUser: boolean;
  isTeam: boolean;
  user: {
    id: string | null;
    name: string | null;
    avatar: AvatarEmoji | null;
  } | null;
}

export interface CommentThread extends CommentItem {
  replies: CommentItem[];
}

interface CommentsProps<TTarget> {
  kind: "recipe" | "article";
  target: TTarget;
  sort: Sort;
  onSortChange: (sort: Sort) => void;
  query: {
    data?: CommentThread[];
    isPending: boolean;
    isError: boolean;
    isFetching: boolean;
    refetch: () => Promise<unknown>;
  };
  add: Mutation<TTarget & { text: string; parentId?: number }>;
  edit: Mutation<{ commentId: number; text: string }>;
  remove: Mutation<number>;
  like: Mutation<number>;
  unlike: Mutation<number>;
}

const authorName = ({ user }: CommentItem) => user?.name || "Anonymous";

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));

/** The comments under a recipe or an article; `RecipeComments` and `ArticleComments` connect it */
export const Comments = <TTarget extends object>({
  kind,
  target,
  sort,
  onSortChange,
  query: { data, isPending, isError, isFetching, refetch },
  add,
  edit,
  remove,
  like,
  unlike,
}: CommentsProps<TTarget>) => {
  const { data: session, status } = useSession();
  const comments = data ?? [];
  const failedToLoad = isError && !data;
  const [commentText, setCommentText] = useState("");
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [commentToDelete, setCommentToDelete] =
    useState<CommentToDelete | null>(null);
  const [replyTarget, setReplyTarget] = useState<{
    id: number;
    parentId: number;
    name: string;
  } | null>(null);
  const [replyText, setReplyText] = useState("");
  const [toggledThreads, setToggledThreads] = useState<Record<number, boolean>>(
    {},
  );
  const commentsCount = comments.reduce(
    (count, { replies }) => count + 1 + replies.length,
    0,
  );

  const handleSubmitComment = () => {
    add.mutate(
      { ...target, text: commentText.trim() },
      { onSuccess: () => setCommentText("") },
    );
  };

  const closeEdit = (commentId: number) => {
    // The Edit button is only back in the page after this render
    flushSync(() => setEditingCommentId(null));
    document.getElementById(`edit-${commentId}`)?.focus();
  };

  const closeReply = () => {
    if (replyTarget)
      document.getElementById(`reply-to-${replyTarget.id}`)?.focus();
    setReplyTarget(null);
    setReplyText("");
  };

  const handleSubmitReply = (parentId: number) => {
    add.mutate(
      { ...target, text: replyText.trim(), parentId },
      {
        onSuccess: () => {
          setToggledThreads((threads) => ({ ...threads, [parentId]: true }));
          closeReply();
        },
      },
    );
  };

  const renderComment = (
    comment: CommentItem,
    parentId: number,
    repliesCount = 0,
  ) => {
    const noun = comment.id === parentId ? "comment" : "reply";
    const isOwner = !!session && session.user.id === comment.user?.id;
    const isEditing = editingCommentId === comment.id;

    return (
      <>
        <div className="mb-2 flex items-start justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar className="size-9" aria-hidden>
              <AvatarFallback className="bg-primary/10 text-lg">
                {comment.user?.avatar ?? DEFAULT_AVATAR}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="flex items-center gap-2 font-medium wrap-anywhere">
                {authorName(comment)}
                {comment.isTeam && <Badge variant="secondary">Team</Badge>}
              </p>
              <p className="text-muted-foreground text-xs">
                {formatDate(comment.createdAt)}
                {comment.updatedAt && " (edited)"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Likes
              comment={comment}
              noun={noun}
              isOwner={isOwner}
              isSignedIn={!!session}
              onToggle={() =>
                (comment.isLikedByUser ? unlike : like).mutate(comment.id)
              }
            />
            {isOwner && !isEditing && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setEditingCommentId(comment.id)}
                  aria-label={`Edit ${noun}`}
                  id={`edit-${comment.id}`}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() =>
                    setCommentToDelete({ id: comment.id, repliesCount })
                  }
                  disabled={remove.isPending}
                  aria-label={`Delete ${noun}`}
                >
                  <Trash2 className="text-destructive h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>
        {isEditing ? (
          <EditForm
            kind={kind}
            noun={noun}
            text={comment.text}
            isPending={edit.isPending}
            onSave={(text) =>
              edit.mutate(
                { commentId: comment.id, text },
                { onSuccess: () => closeEdit(comment.id) },
              )
            }
            onCancel={() => closeEdit(comment.id)}
          />
        ) : (
          <p
            className={cn(
              "text-sm wrap-break-word",
              kind === "article" && "leading-relaxed",
            )}
          >
            {comment.text}
          </p>
        )}
        {session && !isEditing && (
          <Button
            variant="ghost"
            size="sm"
            className="-ml-3 mt-1"
            aria-label={`Reply to ${authorName(comment)}`}
            id={`reply-to-${comment.id}`}
            aria-expanded={replyTarget?.id === comment.id}
            onClick={() =>
              replyTarget?.id === comment.id
                ? closeReply()
                : setReplyTarget({
                    id: comment.id,
                    parentId,
                    name: authorName(comment),
                  })
            }
          >
            Reply
          </Button>
        )}
      </>
    );
  };

  return (
    <div className="mt-12 border-t pt-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-2xl font-medium tracking-tight">
          Comments
          {data && (
            <span className="text-muted-foreground ml-2 text-base tabular-nums">
              {commentsCount}
            </span>
          )}
        </h3>
        {comments.length > 1 && (
          <div role="group" aria-label="Sort comments" className="flex gap-1">
            {SORTS.map(({ value, label }) => (
              <Button
                key={value}
                variant={sort === value ? "secondary" : "ghost"}
                size="sm"
                aria-pressed={sort === value}
                onClick={() => onSortChange(value)}
              >
                {label}
              </Button>
            ))}
          </div>
        )}
      </div>

      {status === "loading" ? (
        <Skeleton className="mb-6 h-9 w-60" />
      ) : session ? (
        <div className="mb-6">
          <CommentInput
            placeholder="Add a comment"
            value={commentText}
            onChange={setCommentText}
            className="mb-2 min-h-25"
          >
            <Button
              onClick={handleSubmitComment}
              disabled={add.isPending || !commentText.trim()}
            >
              {add.isPending ? "Posting…" : "Post comment"}
            </Button>
          </CommentInput>
        </div>
      ) : (
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <p className="text-muted-foreground text-sm">
            Sign in to leave a comment
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                Sign in
              </Button>
            </DialogTrigger>
            <AuthDialogContent
              title="Sign in to comment"
              notice={`Log in or create an account to comment on ${kind}s.`}
            />
          </Dialog>
        </div>
      )}

      {isPending ? (
        <div className="space-y-4" role="status" aria-label="Loading comments">
          {[0, 1].map((i) => (
            <div key={i} className="rounded-2xl border p-4">
              <Skeleton className="mb-2 h-4 w-32" />
              <Skeleton className="mb-3 h-3 w-40" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      ) : failedToLoad ? (
        <div role="alert" className="flex flex-wrap items-center gap-3 py-2">
          <p className="text-destructive">Comments couldn't be loaded.</p>
          <Button
            variant="outline"
            size="sm"
            disabled={isFetching}
            onClick={() => void refetch()}
          >
            Try again
          </Button>
        </div>
      ) : comments.length === 0 ? (
        <p className="text-muted-foreground py-2">No comments yet</p>
      ) : (
        <div className="space-y-4">
          {comments.map((thread) => {
            const { id, replies } = thread;
            const isOpen =
              toggledThreads[id] ?? replies.length <= MAX_OPEN_REPLIES;

            return (
              <div key={id} className="rounded-2xl border p-4">
                {renderComment(thread, id, replies.length)}
                {replies.length > MAX_OPEN_REPLIES && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-2"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setToggledThreads({ ...toggledThreads, [id]: !isOpen })
                    }
                  >
                    {isOpen ? "Hide" : "Show"}{" "}
                    {countNoun(replies.length, "reply", "replies")}
                  </Button>
                )}
                {isOpen && replies.length > 0 && (
                  <ul
                    aria-label={`Replies to ${authorName(thread)}`}
                    className="mt-4 space-y-4 border-l pl-4"
                  >
                    {replies.map((reply) => (
                      <li key={reply.id}>{renderComment(reply, id)}</li>
                    ))}
                  </ul>
                )}
                {replyTarget?.parentId === id && (
                  // Keyed so that picking another comment moves focus here again
                  <div key={replyTarget.id} className="mt-4 space-y-2">
                    <CommentInput
                      focused
                      label={`Reply to ${replyTarget.name}`}
                      placeholder={`Reply to ${replyTarget.name}`}
                      value={replyText}
                      onChange={setReplyText}
                      className="min-h-20"
                    >
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" onClick={closeReply}>
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleSubmitReply(id)}
                          disabled={add.isPending || !replyText.trim()}
                        >
                          {add.isPending ? "Posting…" : "Post reply"}
                        </Button>
                      </div>
                    </CommentInput>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <DeleteDialog
        kind={kind}
        comment={commentToDelete}
        onClose={() => setCommentToDelete(null)}
        onConfirm={remove.mutate}
      />
    </div>
  );
};
