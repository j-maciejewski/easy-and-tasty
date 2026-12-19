import { api } from "@/trpc/react";

import { runAction } from "./runAction";

type UserRole = "viewer" | "editor";
type ActionUser = { id: string; name: string | null };

const getDisplayName = (name: string | null | undefined) => name || "User";

export const useUsersActions = () => {
  const utils = api.useUtils();

  const setUserRole = api.authorized.user.setUserRole.useMutation();
  const deleteUser = api.authorized.user.deleteUser.useMutation();
  const resendVerification =
    api.authorized.user.resendVerification.useMutation();
  const deleteStaleUnverified =
    api.authorized.user.deleteStaleUnverified.useMutation();

  const invalidateAfterDelete = () =>
    Promise.all([
      utils.authorized.user.getUsers.invalidate(),
      utils.authorized.comment.getComments.invalidate(),
      utils.authorized.recipe.getSummaryStats.invalidate(),
      utils.authorized.recipe.getRecipes.invalidate(),
      utils.authorized.article.getSummaryStats.invalidate(),
    ]);
  const sendEmail = api.authorized.user.sendEmail.useMutation();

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
        await invalidateAfterDelete();
      },
      `${getDisplayName(user.name)} was deleted.`,
      "There was an error while deleting the user.",
      onSuccess,
    );

  const handleSendEmail = (
    user: ActionUser,
    email: { subject: string; body: string },
    onSuccess?: () => void,
  ) =>
    runAction(
      () => sendEmail.mutateAsync({ id: user.id, ...email }),
      `Email sent to ${getDisplayName(user.name)}.`,
      "There was an error while sending the email.",
      onSuccess,
    );

  const handleResendVerification = (user: ActionUser) =>
    runAction(
      () => resendVerification.mutateAsync(user.id),
      `Verification email sent to ${getDisplayName(user.name)}.`,
      "There was an error while sending the verification email.",
    );

  const handleDeleteStaleUnverified = (olderThanDays: number) =>
    runAction(
      async () => {
        const { deleted } = await deleteStaleUnverified.mutateAsync({
          olderThanDays,
        });
        await invalidateAfterDelete();
        return deleted;
      },
      (deleted) =>
        `${deleted} unverified user${deleted === 1 ? " was" : "s were"} deleted.`,
      "There was an error while deleting unverified users.",
    );

  return {
    handleSetUserRole,
    handleDeleteUser,
    handleResendVerification,
    handleDeleteStaleUnverified,
    handleSendEmail,
  };
};
