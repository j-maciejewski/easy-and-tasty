import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { z } from "zod";

import type { categoryFormSchema } from "@/constants";
import { useRefreshCuisines } from "@/context";
import { useTRPC } from "@/trpc/react";

import { createPublishableActions } from "./createPublishableActions";

export const useCuisinesActions = () => {
  const api = useTRPC();
  const refreshCuisines = useRefreshCuisines();
  const queryClient = useQueryClient();
  const { cuisine } = api.authorized;

  const actions = createPublishableActions<z.infer<typeof categoryFormSchema>>({
    noun: "cuisine",
    plural: "cuisines",
    mutations: {
      add: useMutation(cuisine.addCuisine.mutationOptions()).mutateAsync,
      edit: useMutation(cuisine.editCuisine.mutationOptions()).mutateAsync,
      remove: useMutation(cuisine.deleteCuisine.mutationOptions()).mutateAsync,
      publish: useMutation(cuisine.publishCuisine.mutationOptions())
        .mutateAsync,
      unpublish: useMutation(cuisine.unpublishCuisine.mutationOptions())
        .mutateAsync,
      bulkSetPublished: useMutation(cuisine.bulkSetPublished.mutationOptions())
        .mutateAsync,
      bulkDelete: useMutation(cuisine.bulkDelete.mutationOptions()).mutateAsync,
    },
    // recipe rows hold taxonomy ids, so deletes and renames must refetch them too
    refresh: () =>
      Promise.all([
        refreshCuisines(),
        queryClient.invalidateQueries(
          api.authorized.recipe.getRecipes.pathFilter(),
        ),
      ]),
    invalidateItem: (id) =>
      queryClient.invalidateQueries(
        api.authorized.cuisine.getCuisine.queryFilter(id),
      ),
  });

  return {
    ...actions,
    handleCreateCuisine: actions.handleCreate,
    handleUpdateCuisine: actions.handleUpdate,
  };
};
