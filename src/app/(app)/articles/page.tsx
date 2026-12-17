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
        <Suspense
          fallback={
            <ArticlesList articles={firstPage.articles} variant="cards" />
          }
        >
          <InfiniteArticleList initialPage={firstPage} />
        </Suspense>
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
