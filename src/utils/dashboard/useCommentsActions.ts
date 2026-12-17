import { api } from "@/trpc/react";

import { runAction } from "./runAction";
import type { CommentType } from "./tableParams";

export const useCommentsActions = () => {
  const utils = api.useUtils();

  const deleteComments = api.authorized.comment.deleteComments.useMutation();
  const deleteCommentsByUser =
    api.authorized.comment.deleteCommentsByUser.useMutation();

  const invalidateCommentQueries = () =>
    Promise.all([
      utils.authorized.comment.getComments.invalidate(),
      utils.authorized.recipe.getSummaryStats.invalidate(),
      utils.authorized.recipe.getRecipes.invalidate(),
      utils.authorized.article.getSummaryStats.invalidate(),
      utils.public.comment.getCommentsByRecipeId.invalidate(),
      utils.public.comment.getCommentsByArticleId.invalidate(),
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
