import type { z } from "zod";

import type { pageFormSchema } from "@/constants";
import { api } from "@/trpc/react";

import { createPublishableActions } from "./createPublishableActions";

export const useArticlesActions = () => {
  const utils = api.useUtils();
  const { article } = api.authorized;

  const actions = createPublishableActions<z.infer<typeof pageFormSchema>>({
    noun: "article",
    plural: "articles",
    mutations: {
      add: article.addArticle.useMutation().mutateAsync,
      edit: article.editArticle.useMutation().mutateAsync,
      remove: article.deleteArticle.useMutation().mutateAsync,
      publish: article.publishArticle.useMutation().mutateAsync,
      unpublish: article.unpublishArticle.useMutation().mutateAsync,
      bulkSetPublished: article.bulkSetPublished.useMutation().mutateAsync,
      bulkDelete: article.bulkDelete.useMutation().mutateAsync,
    },
    refresh: () =>
      Promise.all([
        utils.authorized.article.getArticles.invalidate(),
        utils.authorized.article.getArticle.invalidate(),
        utils.authorized.article.getArticleById.invalidate(),
        utils.authorized.article.getSummaryStats.invalidate(),
        utils.public.article.getArticles.invalidate(),
        utils.public.article.getArticle.invalidate(),
        utils.public.article.getArticlesSlugs.invalidate(),
      ]),
  });

  return {
    ...actions,
    handleCreateArticle: actions.handleCreate,
    handleUpdateArticle: actions.handleUpdate,
  };
};
