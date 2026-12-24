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
  return createPublishableActions<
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
      Promise.all(
        [
          article.getArticles,
          article.getArticleById,
          article.getSummaryStats,
          api.authorized.media.getMedia,
          api.public.article.getArticle,
          api.public.article.getArticlesSlugs,
        ].map((query) => queryClient.invalidateQueries(query.pathFilter())),
      ),
  });
};
