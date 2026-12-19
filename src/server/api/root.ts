import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";

import {
  authenticatedCommentRouter,
  authenticatedRecipeRouter,
  authenticatedUserRouter,
} from "./routers/authenticated";
import {
  authorizedAnalyticsRouter,
  authorizedArticleRouter,
  authorizedAuditRouter,
  authorizedCategoryRouter,
  authorizedCommentRouter,
  authorizedCuisineRouter,
  authorizedEmailRouter,
  authorizedHomeRouter,
  authorizedMediaRouter,
  authorizedNavigationRouter,
  authorizedNewsletterRouter,
  authorizedRecipeRouter,
  authorizedSeoRouter,
  authorizedUserRouter,
} from "./routers/authorized";
import {
  publicArticleRouter,
  publicCategoryRouter,
  publicCommentRouter,
  publicCuisineRouter,
  publicEventRouter,
  publicHomeRouter,
  publicNavigationRouter,
  publicRecipeRouter,
  publicSeoRouter,
} from "./routers/public";

export const appRouter = createTRPCRouter({
  public: {
    recipe: publicRecipeRouter,
    cuisine: publicCuisineRouter,
    category: publicCategoryRouter,
    comment: publicCommentRouter,
    navigation: publicNavigationRouter,
    home: publicHomeRouter,
    article: publicArticleRouter,
    seo: publicSeoRouter,
    event: publicEventRouter,
  },
  authenticated: {
    comment: authenticatedCommentRouter,
    recipe: authenticatedRecipeRouter,
    user: authenticatedUserRouter,
  },
  authorized: {
    category: authorizedCategoryRouter,
    comment: authorizedCommentRouter,
    cuisine: authorizedCuisineRouter,
    email: authorizedEmailRouter,
    recipe: authorizedRecipeRouter,
    user: authorizedUserRouter,
    navigation: authorizedNavigationRouter,
    home: authorizedHomeRouter,
    article: authorizedArticleRouter,
    seo: authorizedSeoRouter,
    media: authorizedMediaRouter,
    analytics: authorizedAnalyticsRouter,
    audit: authorizedAuditRouter,
    newsletter: authorizedNewsletterRouter,
  },
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
