import {
  createCallerFactory,
  createTRPCRouter,
  mergeRouters,
} from "@/server/api/trpc";

import {
  authenticatedCollectionRouter,
  authenticatedCommentRouter,
  authenticatedRecipeRouter,
  authenticatedUserRouter,
} from "./routers/authenticated";
import {
  authorizedAnalyticsRouter,
  authorizedArticleRouter,
  authorizedAuditRouter,
  authorizedBrokenContentRouter,
  authorizedCategoryRouter,
  authorizedCommentRouter,
  authorizedCuisineRouter,
  authorizedEmailRouter,
  authorizedHomeRouter,
  authorizedMediaRouter,
  authorizedMenuRouter,
  authorizedNavigationRouter,
  authorizedNewsletterRouter,
  authorizedNewsletterSendRouter,
  authorizedRecipeRouter,
  authorizedReportRouter,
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
  publicMenuRouter,
  publicNavigationRouter,
  publicRecipeRouter,
  publicReportRouter,
  publicSeoRouter,
} from "./routers/public";

const routes = {
  public: {
    recipe: publicRecipeRouter,
    cuisine: publicCuisineRouter,
    category: publicCategoryRouter,
    comment: publicCommentRouter,
    navigation: publicNavigationRouter,
    home: publicHomeRouter,
    article: publicArticleRouter,
    menu: publicMenuRouter,
    seo: publicSeoRouter,
    event: publicEventRouter,
    report: publicReportRouter,
  },
  authenticated: {
    collection: authenticatedCollectionRouter,
    comment: authenticatedCommentRouter,
    recipe: authenticatedRecipeRouter,
    user: authenticatedUserRouter,
  },
};

const authorized = {
  brokenContent: authorizedBrokenContentRouter,
  category: authorizedCategoryRouter,
  comment: authorizedCommentRouter,
  cuisine: authorizedCuisineRouter,
  email: authorizedEmailRouter,
  recipe: authorizedRecipeRouter,
  report: authorizedReportRouter,
  user: authorizedUserRouter,
  navigation: authorizedNavigationRouter,
  home: authorizedHomeRouter,
  article: authorizedArticleRouter,
  menu: authorizedMenuRouter,
  seo: authorizedSeoRouter,
  media: authorizedMediaRouter,
  analytics: authorizedAnalyticsRouter,
  audit: authorizedAuditRouter,
};

/** Served by /api/trpc. Newsletter sends are left out so its `maxDuration` can stay short. */
export const queryRouter = createTRPCRouter({
  ...routes,
  authorized: { ...authorized, newsletter: authorizedNewsletterRouter },
});

/** Served by /api/trpc-send, which gives a newsletter send the time it needs. */
export const sendRouter = createTRPCRouter({
  authorized: { newsletter: authorizedNewsletterSendRouter },
});

/** Every procedure: the client's type and server-side callers. */
export const appRouter = createTRPCRouter({
  ...routes,
  authorized: {
    ...authorized,
    newsletter: mergeRouters(
      authorizedNewsletterRouter,
      authorizedNewsletterSendRouter,
    ),
  },
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
