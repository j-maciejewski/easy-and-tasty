"use client";

import {
  keepPreviousData,
  type QueryClient,
  type QueryFilters,
  replaceEqualDeep,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { Heart, Pencil, Trash2, X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { flushSync } from "react-dom";

import { toast } from "@/components/app/toast";
import { AuthDialogContent } from "@/components/auth_forms";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  Button,
  Dialog,
  DialogTrigger,
  Skeleton,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";
import { useSession } from "@/hooks";
import { cn } from "@/lib/utils";
import { useTRPC } from "@/trpc/react";
import { holdOrder } from "@/utils";

const MAX_LENGTH = 256;
// Longer threads start collapsed
const MAX_OPEN_REPLIES = 3;

const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "likes", label: "Most liked" },
] as const;
type Sort = (typeof SORTS)[number]["value"];

interface Mutation<TInput> {
  mutate(input: TInput, options?: { onSuccess?: () => void }): void;
  isPending: boolean;
}

interface CommentItem {
  id: number;
  text: string;
  createdAt: Date;
  updatedAt: Date | null;
  likesCount: number;
  isLikedByUser: boolean;
  isTeam: boolean;
  user: { id: string | null; name: string | null } | null;
}

interface CommentThread extends CommentItem {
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

const mutationOptions =
  (queryClient: QueryClient, comments: QueryFilters) =>
  (errorMessage: string, successMessage?: string) => ({
    onSuccess: async () => {
      if (successMessage) toast.success(successMessage);
      // Invalidating reuses a first load still in flight, which predates the change
      await queryClient.cancelQueries(comments);
      void queryClient.invalidateQueries(comments);
    },
    onError: (error: { message: string }) => {
      toast.error(error.message || errorMessage);
    },
  });

const listOptions = (sort: Sort) => ({
  placeholderData: keepPreviousData,
  // Refetching after a like must not move the comment under the reader's finger
  structuralSharing: (shown: unknown, fresh: unknown) =>
    // An unchanged list must stay the same array, or the placeholder renders forever
    replaceEqualDeep(
      shown,
      holdOrder(shown as CommentThread[] | undefined, fresh as CommentThread[]),
    ),
  // Dropped when switched away from, so that choosing it again ranks afresh
  gcTime: sort === "likes" ? 0 : undefined,
});

const validate = (text: string) => {
  if (!text.trim()) {
    toast.error("Comment cannot be empty");
    return false;
  }
  if (text.length > MAX_LENGTH) {
    toast.error(`Comment is too long (max ${MAX_LENGTH} characters)`);
    return false;
  }
  return true;
};

const countLabel = (count: number) =>
  `${count} ${count === 1 ? "reply" : "replies"}`;

const authorName = ({ user }: CommentItem) => user?.name || "Anonymous";

const focusOnMount = (element: HTMLTextAreaElement | null) => element?.focus();

const CommentInput = ({
  value,
  onChange,
  className,
  placeholder,
  label,
  focused = false,
  children,
}: {
  value: string;
  onChange: (value: string) => void;
  className: string;
  placeholder?: string;
  label?: string;
  focused?: boolean;
  children: ReactNode;
}) => (
  <>
    <Textarea
      ref={focused ? focusOnMount : undefined}
      aria-label={label}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={className}
      maxLength={MAX_LENGTH}
    />
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground text-sm">
        {value.length}/{MAX_LENGTH}
      </span>
      {children}
    </div>
  </>
);

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));

const Comments = <TTarget extends object>({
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
  const [editText, setEditText] = useState("");
  const [commentToDelete, setCommentToDelete] = useState<{
    id: number;
    repliesCount: number;
  } | null>(null);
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
  const isArticle = kind === "article";

  const handleSubmitComment = () => {
    if (!session) {
      toast.error("Sign in to comment");
      return;
    }
    if (!validate(commentText)) return;
    add.mutate(
      { ...target, text: commentText.trim() },
      { onSuccess: () => setCommentText("") },
    );
  };

  const startEdit = (commentId: number | null, text = "") => {
    setEditingCommentId(commentId);
    setEditText(text);
  };

  const closeEdit = (commentId: number) => {
    // The Edit button is only back in the page after this render
    flushSync(() => startEdit(null));
    document.getElementById(`edit-${commentId}`)?.focus();
  };

  const handleSaveEdit = (commentId: number) => {
    if (!validate(editText)) return;
    edit.mutate(
      { commentId, text: editText.trim() },
      { onSuccess: () => closeEdit(commentId) },
    );
  };

  const closeReply = () => {
    if (replyTarget)
      document.getElementById(`reply-to-${replyTarget.id}`)?.focus();
    setReplyTarget(null);
    setReplyText("");
  };

  const handleSubmitReply = (parentId: number) => {
    if (!validate(replyText)) return;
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

  const confirmDelete = () => {
    if (commentToDelete) {
      remove.mutate(commentToDelete.id);
      setCommentToDelete(null);
    }
  };

  const renderComment = (
    comment: CommentItem,
    parentId: number,
    repliesCount = 0,
  ) => {
    const noun = comment.id === parentId ? "comment" : "reply";
    const isOwner = !!session && session.user.id === comment.user?.id;
    const isLiked = comment.isLikedByUser;
    const likes = comment.likesCount > 0 ? comment.likesCount : "";

    return (
      <>
        <div className="mb-2 flex items-start justify-between">
          <div>
            <p className="flex items-center gap-2 font-medium">
              {authorName(comment)}
              {comment.isTeam && <Badge variant="secondary">Team</Badge>}
            </p>
            <p className="text-muted-foreground text-xs">
              {formatDate(comment.createdAt)}
              {comment.updatedAt &&
                comment.updatedAt !== comment.createdAt &&
                " (edited)"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isOwner ? (
              comment.likesCount > 0 && (
                <div className="text-muted-foreground flex h-8 items-center gap-1 px-2">
                  <Heart className="h-4 w-4" />
                  <span className="text-xs">{comment.likesCount}</span>
                </div>
              )
            ) : session ? (
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "h-8 gap-1",
                  isLiked && "text-red-500 hover:text-red-600",
                )}
                onClick={() => (isLiked ? unlike : like).mutate(comment.id)}
                aria-label={`${isLiked ? "Unlike" : "Like"} ${noun}`}
              >
                <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
                <span className="text-xs">{likes}</span>
              </Button>
            ) : (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1"
                      disabled
                      aria-label={`Sign in to like this ${noun}`}
                    >
                      <Heart className="h-4 w-4" />
                      <span className="text-xs">{likes}</span>
                    </Button>
                  </span>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Sign in to like this {noun}</p>
                </TooltipContent>
              </Tooltip>
            )}
            {isOwner && editingCommentId !== comment.id && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => startEdit(comment.id, comment.text)}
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
        {editingCommentId === comment.id ? (
          <div className="space-y-2">
            <CommentInput
              value={editText}
              onChange={setEditText}
              label={`Edit ${noun}`}
              focused
              className={isArticle ? "min-h-20" : "min-h-25"}
            >
              <div className="flex gap-2">
                <Button
                  variant={isArticle ? "outline" : "ghost"}
                  size="sm"
                  onClick={() => closeEdit(comment.id)}
                  disabled={!isArticle && edit.isPending}
                >
                  <X
                    className={cn("mr-1", isArticle ? "h-3 w-3" : "h-4 w-4")}
                  />
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleSaveEdit(comment.id)}
                  disabled={edit.isPending || !editText.trim()}
                >
                  {edit.isPending ? "Saving…" : "Save"}
                </Button>
              </div>
            </CommentInput>
          </div>
        ) : (
          <p
            className={cn(
              "text-sm wrap-break-word",
              isArticle && "leading-relaxed",
            )}
          >
            {comment.text}
          </p>
        )}
        {session && editingCommentId !== comment.id && (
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
                    {isOpen ? "Hide" : "Show"} {countLabel(replies.length)}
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

      <AlertDialog
        open={commentToDelete !== null}
        onOpenChange={(open) => !open && setCommentToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {isArticle ? "Delete Comment?" : "Delete Comment"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {!!commentToDelete?.repliesCount &&
                `This also deletes ${countLabel(commentToDelete.repliesCount)} to it, including other people's. `}
              {isArticle
                ? "This action cannot be undone. This will permanently delete your comment."
                : "Are you sure you want to delete this comment? This action cannot be undone."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export const RecipeComments = ({ recipeId }: { recipeId: number }) => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const [sort, setSort] = useState<Sort>("newest");
  const options = mutationOptions(
    queryClient,
    api.public.comment.getCommentsByRecipeId.queryFilter({ recipeId }),
  );
  const { comment } = api.authenticated;

  return (
    <Comments
      kind="recipe"
      target={{ recipeId }}
      sort={sort}
      onSortChange={setSort}
      query={useQuery(
        api.public.comment.getCommentsByRecipeId.queryOptions(
          { recipeId, sort },
          listOptions(sort),
        ),
      )}
      add={useMutation(
        comment.addComment.mutationOptions(
          options("Failed to add comment", "Comment posted"),
        ),
      )}
      edit={useMutation(
        comment.editComment.mutationOptions(
          options("Failed to update comment", "Comment updated"),
        ),
      )}
      remove={useMutation(
        comment.deleteComment.mutationOptions(
          options("Failed to delete comment", "Comment deleted"),
        ),
      )}
      like={useMutation(
        comment.likeComment.mutationOptions(options("Failed to like comment")),
      )}
      unlike={useMutation(
        comment.unlikeComment.mutationOptions(
          options("Failed to unlike comment"),
        ),
      )}
    />
  );
};

export const ArticleComments = ({ articleId }: { articleId: number }) => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const [sort, setSort] = useState<Sort>("newest");
  const options = mutationOptions(
    queryClient,
    api.public.comment.getCommentsByArticleId.queryFilter({ articleId }),
  );
  const { comment } = api.authenticated;

  return (
    <Comments
      kind="article"
      target={{ articleId }}
      sort={sort}
      onSortChange={setSort}
      query={useQuery(
        api.public.comment.getCommentsByArticleId.queryOptions(
          { articleId, sort },
          listOptions(sort),
        ),
      )}
      add={useMutation(
        comment.addArticleComment.mutationOptions(
          options("Failed to add comment", "Comment posted"),
        ),
      )}
      edit={useMutation(
        comment.editArticleComment.mutationOptions(
          options("Failed to update comment", "Comment updated"),
        ),
      )}
      remove={useMutation(
        comment.deleteArticleComment.mutationOptions(
          options("Failed to delete comment", "Comment deleted"),
        ),
      )}
      like={useMutation(
        comment.likeArticleComment.mutationOptions(
          options("Failed to like comment"),
        ),
      )}
      unlike={useMutation(
        comment.unlikeArticleComment.mutationOptions(
          options("Failed to unlike comment"),
        ),
      )}
    />
  );
};
