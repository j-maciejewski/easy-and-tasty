import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { z } from "zod";

import type { recipeFormSchema } from "@/constants";
import { useRefreshCategories, useRefreshCuisines } from "@/context";
import { useTRPC } from "@/trpc/react";

import { createPublishableActions } from "./createPublishableActions";
import { runAction } from "./runAction";

export const useRecipesActions = () => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const refreshCategories = useRefreshCategories();
  const refreshCuisines = useRefreshCuisines();
  const { recipe } = api.authorized;

  const bulkAddCategory = useMutation(recipe.bulkAddCategory.mutationOptions());
  const bulkAddCuisine = useMutation(recipe.bulkAddCuisine.mutationOptions());

  const invalidateRecipeQueries = () =>
    Promise.all([
      queryClient.invalidateQueries(
        api.authorized.recipe.getRecipes.pathFilter(),
      ),
      queryClient.invalidateQueries(
        api.authorized.recipe.getRecipe.pathFilter(),
      ),
      queryClient.invalidateQueries(api.authorized.media.getMedia.pathFilter()),
      queryClient.invalidateQueries(
        api.authorized.recipe.getSummaryStats.pathFilter(),
      ),
      queryClient.invalidateQueries(
        api.public.recipe.getRecipesSlugs.pathFilter(),
      ),
      queryClient.invalidateQueries(
        api.public.recipe.getRecipeBySlug.pathFilter(),
      ),
      queryClient.invalidateQueries(
        api.public.recipe.getRandomRecipes.pathFilter(),
      ),
      queryClient.invalidateQueries(
        api.public.comment.getCommentsByRecipeId.pathFilter(),
      ),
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
      add: useMutation(recipe.addRecipe.mutationOptions()).mutateAsync,
      edit: useMutation(recipe.editRecipe.mutationOptions()).mutateAsync,
      remove: useMutation(recipe.deleteRecipe.mutationOptions()).mutateAsync,
      publish: useMutation(recipe.publishRecipe.mutationOptions()).mutateAsync,
      unpublish: useMutation(recipe.unpublishRecipe.mutationOptions())
        .mutateAsync,
      bulkSetPublished: useMutation(recipe.bulkSetPublished.mutationOptions())
        .mutateAsync,
      bulkDelete: useMutation(recipe.bulkDelete.mutationOptions()).mutateAsync,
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
