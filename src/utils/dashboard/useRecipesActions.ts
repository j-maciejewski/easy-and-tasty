import type { z } from "zod";

import type { recipeFormSchema } from "@/constants";
import { useRefreshCategories, useRefreshCuisines } from "@/context";
import { api } from "@/trpc/react";

import { createPublishableActions } from "./createPublishableActions";
import { runAction } from "./runAction";

export const useRecipesActions = () => {
  const utils = api.useUtils();
  const refreshCategories = useRefreshCategories();
  const refreshCuisines = useRefreshCuisines();
  const { recipe } = api.authorized;

  const bulkAddCategory = recipe.bulkAddCategory.useMutation();
  const bulkAddCuisine = recipe.bulkAddCuisine.useMutation();

  const invalidateRecipeQueries = () =>
    Promise.all([
      utils.authorized.recipe.getRecipes.invalidate(),
      utils.authorized.recipe.getRecipe.invalidate(),
      utils.authorized.media.getMedia.invalidate(),
      utils.authorized.recipe.getSummaryStats.invalidate(),
      utils.public.recipe.getRecipesSlugs.invalidate(),
      utils.public.recipe.getRecipeBySlug.invalidate(),
      utils.public.recipe.getRandomRecipes.invalidate(),
      utils.public.comment.getCommentsByRecipeId.invalidate(),
      refreshCategories(),
      refreshCuisines(),
    ]);

  type FormValues = z.infer<typeof recipeFormSchema>;
  const actions = createPublishableActions<
    FormValues,
    FormValues & { updatedAt: Date | null },
    { updatedAt: Date }
  >({
    noun: "recipe",
    plural: "recipes",
    mutations: {
      add: recipe.addRecipe.useMutation().mutateAsync,
      edit: recipe.editRecipe.useMutation().mutateAsync,
      remove: recipe.deleteRecipe.useMutation().mutateAsync,
      publish: recipe.publishRecipe.useMutation().mutateAsync,
      unpublish: recipe.unpublishRecipe.useMutation().mutateAsync,
      bulkSetPublished: recipe.bulkSetPublished.useMutation().mutateAsync,
      bulkDelete: recipe.bulkDelete.useMutation().mutateAsync,
    },
    refresh: invalidateRecipeQueries,
  });

  const bulkAssign =
    (
      label: "Category" | "Cuisine",
      mutate: (ids: number[], id: number) => Promise<unknown>,
    ) =>
    (ids: number[], id: number, onSuccess?: () => void) =>
      runAction(
        async () => {
          await mutate(ids, id);
          await invalidateRecipeQueries();
        },
        `${label} added to ${actions.countItems(ids.length)}.`,
        `There was an error while assigning the ${label.toLowerCase()}.`,
        onSuccess,
      );

  return {
    ...actions,
    handleCreateRecipe: actions.handleCreate,
    handleUpdateRecipe: actions.handleUpdate,
    handleBulkAddCategory: bulkAssign("Category", (ids, categoryId) =>
      bulkAddCategory.mutateAsync({ ids, categoryId }),
    ),
    handleBulkAddCuisine: bulkAssign("Cuisine", (ids, cuisineId) =>
      bulkAddCuisine.mutateAsync({ ids, cuisineId }),
    ),
  };
};
