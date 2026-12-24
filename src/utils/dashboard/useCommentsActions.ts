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
    Promise.all(
      [
        api.authorized.comment.getComments,
        api.authorized.recipe.getSummaryStats,
        api.authorized.recipe.getRecipes,
        api.authorized.article.getSummaryStats,
        api.public.comment.getCommentsByRecipeId,
        api.public.comment.getCommentsByArticleId,
      ].map((query) => queryClient.invalidateQueries(query.pathFilter())),
    );

  const handleDeleteComment = (type: CommentType, id: number) =>
    runAction(
      async () => {
        await deleteComments.mutateAsync({ type, ids: [id] });
        await invalidateCommentQueries();
      },
      "Comment was deleted.",
      "There was an error while deleting the comment.",
    );

  const handleDeleteCommentsByUser = (type: CommentType, userId: string) =>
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
    );

  return { handleDeleteComment, handleDeleteCommentsByUser };
};
