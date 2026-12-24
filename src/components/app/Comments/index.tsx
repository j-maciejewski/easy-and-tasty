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
import { useState } from "react";

import { toast } from "@/components/app/toast";
import { useTRPC } from "@/trpc/react";
import { holdOrder } from "@/utils";

import { Comments, type CommentThread, type Sort } from "./Comments";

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
