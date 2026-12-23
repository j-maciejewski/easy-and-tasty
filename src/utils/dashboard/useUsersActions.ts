import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/react";

import { runAction } from "./runAction";

export type UserRole = "viewer" | "editor" | "admin";
type ActionUser = { id: string; name: string | null };

const getDisplayName = (name: string | null | undefined) => name || "User";

export const useUsersActions = () => {
  const api = useTRPC();
  const queryClient = useQueryClient();

  const setUserRole = useMutation(
    api.authorized.user.setUserRole.mutationOptions(),
  );
  const deleteUser = useMutation(
    api.authorized.user.deleteUser.mutationOptions(),
  );
  const resendVerification = useMutation(
    api.authorized.user.resendVerification.mutationOptions(),
  );
  const deleteStaleUnverified = useMutation(
    api.authorized.user.deleteStaleUnverified.mutationOptions(),
  );

  const invalidateAfterDelete = () =>
    Promise.all([
      queryClient.invalidateQueries(api.authorized.user.getUsers.pathFilter()),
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
    ]);
  const sendEmail = useMutation(
    api.authorized.user.sendEmail.mutationOptions(),
  );

  const handleSetUserRole = (
    user: ActionUser,
    role: UserRole,
    onSuccess?: () => void,
  ) =>
    runAction(
      async () => {
        await setUserRole.mutateAsync({ id: user.id, role });
        await queryClient.invalidateQueries(
          api.authorized.user.getUsers.pathFilter(),
        );
      },
      `${getDisplayName(user.name)} is now ${role === "viewer" ? "a viewer" : `an ${role}`}.`,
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
