import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/react";

import { runAction } from "./runAction";
import type { CommentType } from "./tableParams";

export const useCommentsActions = () => {
  const api = useTRPC();
  const queryClient = useQueryClient();

  const deleteComments = useMutation(
    api.authorized.comment.deleteComments.mutationOptions(),
  );
  const deleteCommentsByUser = useMutation(
    api.authorized.comment.deleteCommentsByUser.mutationOptions(),
  );

  const invalidateCommentQueries = () =>
    Promise.all([
      queryClient.invalidateQueries(
        api.authorized.comment.getComments.pathFilter(),
      ),
      queryClient.invalidateQueries(
        api.authorized.recipe.getSummaryStats.pathFilter(),
      ),
      queryClient.invalidateQueries(
        api.authorized.recipe.getRecipes.pathFilter(),
      ),
      queryClient.invalidateQueries(
        api.authorized.article.getSummaryStats.pathFilter(),
      ),
      queryClient.invalidateQueries(
        api.public.comment.getCommentsByRecipeId.pathFilter(),
      ),
      queryClient.invalidateQueries(
        api.public.comment.getCommentsByArticleId.pathFilter(),
      ),
    ]);

  const handleDeleteComment = (
    type: CommentType,
    id: number,
    onSuccess?: () => void,
  ) =>
    runAction(
      async () => {
        await deleteComments.mutateAsync({ type, ids: [id] });
        await invalidateCommentQueries();
      },
      "Comment was deleted.",
      "There was an error while deleting the comment.",
      onSuccess,
    );

  const handleDeleteCommentsByUser = (
    type: CommentType,
    userId: string,
    onSuccess?: () => void,
  ) =>
    runAction(
      async () => {
        const { count } = await deleteCommentsByUser.mutateAsync({
          type,
          userId,
        });
        await invalidateCommentQueries();
        return count;
      },
      (count) =>
        count === 1
          ? "1 comment was deleted."
          : `${count} comments were deleted.`,
      "There was an error while deleting the comments.",
      onSuccess,
    );

  return { handleDeleteComment, handleDeleteCommentsByUser };
};
