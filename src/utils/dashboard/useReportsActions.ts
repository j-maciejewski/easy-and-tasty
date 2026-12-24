import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/react";

import { runAction } from "./runAction";

export const useReportsActions = () => {
  const api = useTRPC();
  const queryClient = useQueryClient();

  const resolveReport = useMutation(
    api.authorized.report.resolveReport.mutationOptions(),
  );
  const reopenReport = useMutation(
    api.authorized.report.reopenReport.mutationOptions(),
  );
  const deleteReport = useMutation(
    api.authorized.report.deleteReport.mutationOptions(),
  );

  const run = (mutate: () => Promise<unknown>, done: string, doing: string) =>
    runAction(
      async () => {
        await mutate();
        await queryClient.invalidateQueries(
          api.authorized.report.getReports.pathFilter(),
        );
      },
      `Report was ${done}.`,
      `There was an error while ${doing} the report.`,
    );

  return {
    handleResolve: (id: number) =>
      run(() => resolveReport.mutateAsync(id), "resolved", "resolving"),
    handleReopen: (id: number) =>
      run(() => reopenReport.mutateAsync(id), "reopened", "reopening"),
    handleDelete: (id: number) =>
      run(() => deleteReport.mutateAsync(id), "deleted", "deleting"),
  };
};
