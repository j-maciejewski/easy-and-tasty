import type { z } from "zod";

import type { categoryFormSchema } from "@/constants";
import { useRefreshCuisines } from "@/context";
import { api } from "@/trpc/react";

import { createPublishableActions } from "./createPublishableActions";

export const useCuisinesActions = () => {
  const refreshCuisines = useRefreshCuisines();
  const utils = api.useUtils();
  const { cuisine } = api.authorized;

  const actions = createPublishableActions<z.infer<typeof categoryFormSchema>>({
    noun: "cuisine",
    plural: "cuisines",
    mutations: {
      add: cuisine.addCuisine.useMutation().mutateAsync,
      edit: cuisine.editCuisine.useMutation().mutateAsync,
      remove: cuisine.deleteCuisine.useMutation().mutateAsync,
      publish: cuisine.publishCuisine.useMutation().mutateAsync,
      unpublish: cuisine.unpublishCuisine.useMutation().mutateAsync,
      bulkSetPublished: cuisine.bulkSetPublished.useMutation().mutateAsync,
      bulkDelete: cuisine.bulkDelete.useMutation().mutateAsync,
    },
    // recipe rows hold taxonomy ids, so deletes and renames must refetch them too
    refresh: () =>
      Promise.all([
        refreshCuisines(),
        utils.authorized.recipe.getRecipes.invalidate(),
      ]),
    invalidateItem: (id) => utils.authorized.cuisine.getCuisine.invalidate(id),
  });

  return {
    ...actions,
    handleCreateCuisine: actions.handleCreate,
    handleUpdateCuisine: actions.handleUpdate,
  };
};
