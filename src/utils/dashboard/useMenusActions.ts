import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { z } from "zod";

import type { menuFormSchema } from "@/constants";
import { useTRPC } from "@/trpc/react";

import { createPublishableActions } from "./createPublishableActions";

export const useMenusActions = () => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const { menu } = api.authorized;

  type FormValues = z.infer<typeof menuFormSchema>;
  return createPublishableActions<
    FormValues,
    FormValues & { updatedAt: Date | null },
    { updatedAt: Date }
  >({
    noun: "menu",
    plural: "menus",
    mutations: {
      add: useMutation(menu.addMenu.mutationOptions()).mutateAsync,
      edit: useMutation(menu.editMenu.mutationOptions()).mutateAsync,
      remove: useMutation(menu.deleteMenu.mutationOptions()).mutateAsync,
      publish: useMutation(menu.publishMenu.mutationOptions()).mutateAsync,
      unpublish: useMutation(menu.unpublishMenu.mutationOptions()).mutateAsync,
      bulkSetPublished: useMutation(menu.bulkSetPublished.mutationOptions())
        .mutateAsync,
      bulkDelete: useMutation(menu.bulkDelete.mutationOptions()).mutateAsync,
    },
    refresh: () =>
      Promise.all([
        queryClient.invalidateQueries(menu.pathFilter()),
        queryClient.invalidateQueries(
          api.authorized.media.getMedia.pathFilter(),
        ),
      ]),
  });
};
