import type { z } from "zod";

import type { categoryFormSchema } from "@/constants";
import { useRefreshCategories } from "@/context";
import { api } from "@/trpc/react";

import { createPublishableActions } from "./createPublishableActions";

export const useCategoriesActions = () => {
  const refreshCategories = useRefreshCategories();
  const utils = api.useUtils();
  const { category } = api.authorized;

  const actions = createPublishableActions<z.infer<typeof categoryFormSchema>>({
    noun: "category",
    plural: "categories",
    mutations: {
      add: category.addCategory.useMutation().mutateAsync,
      edit: category.editCategory.useMutation().mutateAsync,
      remove: category.deleteCategory.useMutation().mutateAsync,
      publish: category.publishCategory.useMutation().mutateAsync,
      unpublish: category.unpublishCategory.useMutation().mutateAsync,
      bulkSetPublished: category.bulkSetPublished.useMutation().mutateAsync,
      bulkDelete: category.bulkDelete.useMutation().mutateAsync,
    },
    // recipe rows hold taxonomy ids, so deletes and renames must refetch them too
    refresh: () =>
      Promise.all([
        refreshCategories(),
        utils.authorized.recipe.getRecipes.invalidate(),
      ]),
    invalidateItem: (id) =>
      utils.authorized.category.getCategory.invalidate(id),
  });

  return {
    ...actions,
    handleCreateCategory: actions.handleCreate,
    handleUpdateCategory: actions.handleUpdate,
  };
};
