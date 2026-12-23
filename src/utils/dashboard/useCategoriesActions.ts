import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { z } from "zod";

import type { categoryFormSchema } from "@/constants";
import { useRefreshCategories } from "@/context";
import { useTRPC } from "@/trpc/react";

import { createPublishableActions } from "./createPublishableActions";

export const useCategoriesActions = () => {
  const api = useTRPC();
  const refreshCategories = useRefreshCategories();
  const queryClient = useQueryClient();
  const { category } = api.authorized;

  const actions = createPublishableActions<z.infer<typeof categoryFormSchema>>({
    noun: "category",
    plural: "categories",
    mutations: {
      add: useMutation(category.addCategory.mutationOptions()).mutateAsync,
      edit: useMutation(category.editCategory.mutationOptions()).mutateAsync,
      remove: useMutation(category.deleteCategory.mutationOptions())
        .mutateAsync,
      publish: useMutation(category.publishCategory.mutationOptions())
        .mutateAsync,
      unpublish: useMutation(category.unpublishCategory.mutationOptions())
        .mutateAsync,
      bulkSetPublished: useMutation(category.bulkSetPublished.mutationOptions())
        .mutateAsync,
      bulkDelete: useMutation(category.bulkDelete.mutationOptions())
        .mutateAsync,
    },
    // recipe rows hold taxonomy ids, so deletes and renames must refetch them too
    refresh: () =>
      Promise.all([
        refreshCategories(),
        queryClient.invalidateQueries(
          api.authorized.recipe.getRecipes.pathFilter(),
        ),
      ]),
    invalidateItem: (id) =>
      queryClient.invalidateQueries(
        api.authorized.category.getCategory.queryFilter(id),
      ),
  });

  return {
    ...actions,
    handleCreateCategory: actions.handleCreate,
    handleUpdateCategory: actions.handleUpdate,
  };
};
