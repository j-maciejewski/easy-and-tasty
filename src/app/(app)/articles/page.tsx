import { Suspense } from "react";

import {
  ArticlesList,
  Breadcrumbs,
  EmptyState,
  InfiniteArticleList,
  PageHeading,
} from "@/components/app";
import {
  getFirstArticlesPage,
  getSeoMetadata,
  getTotalArticlesCount,
} from "@/lib/data";
import { TRPCReactProvider } from "@/trpc/react";

export const generateMetadata = () =>
  getSeoMetadata("articles", "Articles", "/articles");

export default async function () {
  const [articlesCount, firstPage] = await Promise.all([
    getTotalArticlesCount(),
    getFirstArticlesPage(),
  ]);

  return (
    <div className="w-full">
      <Breadcrumbs
        paths={[{ label: "Articles", href: "/articles", active: true }]}
      />
      <PageHeading
        title="Articles"
        description="Menus and cooking guides for holidays, weekends and get-togethers"
      />
      {articlesCount !== 0 ? (
        <>
          <h2 className="sr-only">All articles</h2>
          <Suspense
            fallback={
              <ArticlesList articles={firstPage.articles} variant="cards" />
            }
          >
            <TRPCReactProvider>
              <InfiniteArticleList initialPage={firstPage} />
            </TRPCReactProvider>
          </Suspense>
        </>
      ) : (
        <EmptyState
          title="No articles yet"
          description="We're writing the first ones now. Find something to cook in the meantime."
          action={{ label: "Browse all recipes", href: "/all-recipes" }}
        />
      )}
    </div>
  );
}
