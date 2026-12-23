import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { z } from "zod";

import type { pageFormSchema } from "@/constants";
import { useTRPC } from "@/trpc/react";

import { createPublishableActions } from "./createPublishableActions";

export const useArticlesActions = () => {
  const api = useTRPC();
  const queryClient = useQueryClient();
  const { article } = api.authorized;

  type FormValues = z.infer<typeof pageFormSchema>;
  const actions = createPublishableActions<
    FormValues,
    FormValues & { updatedAt: Date | null },
    { updatedAt: Date }
  >({
    noun: "article",
    plural: "articles",
    mutations: {
      add: useMutation(article.addArticle.mutationOptions()).mutateAsync,
      edit: useMutation(article.editArticle.mutationOptions()).mutateAsync,
      remove: useMutation(article.deleteArticle.mutationOptions()).mutateAsync,
      publish: useMutation(article.publishArticle.mutationOptions())
        .mutateAsync,
      unpublish: useMutation(article.unpublishArticle.mutationOptions())
        .mutateAsync,
      bulkSetPublished: useMutation(article.bulkSetPublished.mutationOptions())
        .mutateAsync,
      bulkDelete: useMutation(article.bulkDelete.mutationOptions()).mutateAsync,
    },
    refresh: () =>
      Promise.all([
        queryClient.invalidateQueries(
          api.authorized.article.getArticles.pathFilter(),
        ),
        queryClient.invalidateQueries(
          api.authorized.article.getArticleById.pathFilter(),
        ),
        queryClient.invalidateQueries(
          api.authorized.media.getMedia.pathFilter(),
        ),
        queryClient.invalidateQueries(
          api.authorized.article.getSummaryStats.pathFilter(),
        ),
        queryClient.invalidateQueries(
          api.public.article.getArticle.pathFilter(),
        ),
        queryClient.invalidateQueries(
          api.public.article.getArticlesSlugs.pathFilter(),
        ),
      ]),
  });

  return {
    ...actions,
    handleCreateArticle: actions.handleCreate,
    handleUpdateArticle: actions.handleUpdate,
  };
};
