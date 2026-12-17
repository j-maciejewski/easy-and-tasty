import { api } from "@/trpc/react";

import { runAction } from "./runAction";

type UserRole = "viewer" | "editor";
type ActionUser = { id: string; name: string | null };

const getDisplayName = (name: string | null | undefined) => name || "User";

export const useUsersActions = () => {
  const utils = api.useUtils();

  const setUserRole = api.authorized.user.setUserRole.useMutation();
  const deleteUser = api.authorized.user.deleteUser.useMutation();

  const handleSetUserRole = (
    user: ActionUser,
    role: UserRole,
    onSuccess?: () => void,
  ) =>
    runAction(
      async () => {
        await setUserRole.mutateAsync({ id: user.id, role });
        await utils.authorized.user.getUsers.invalidate();
      },
      `${getDisplayName(user.name)} is now ${role === "editor" ? "an editor" : "a viewer"}.`,
      "There was an error while changing the user's role.",
      onSuccess,
    );

  const handleDeleteUser = (user: ActionUser, onSuccess?: () => void) =>
    runAction(
      async () => {
        await deleteUser.mutateAsync(user.id);
        await Promise.all([
          utils.authorized.user.getUsers.invalidate(),
          utils.authorized.comment.getComments.invalidate(),
          utils.authorized.recipe.getSummaryStats.invalidate(),
          utils.authorized.recipe.getRecipes.invalidate(),
          utils.authorized.article.getSummaryStats.invalidate(),
        ]);
      },
      `${getDisplayName(user.name)} was deleted.`,
      "There was an error while deleting the user.",
      onSuccess,
    );

  return { handleSetUserRole, handleDeleteUser };
};
