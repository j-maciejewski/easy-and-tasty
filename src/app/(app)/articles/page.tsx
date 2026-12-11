import { Metadata } from "next";
import { Suspense } from "react";

import { ArticlesList } from "@/components/app/ArticlesList";
import { Breadcrumbs } from "@/components/app/Breadcrumbs";
import { EmptyState } from "@/components/app/EmptyState";
import { InfiniteArticleList } from "@/components/app/InfiniteArticleList";
import { PageHeading } from "@/components/app/PageHeading";
import { APP_DESCRIPTION } from "@/consts";
import {
  getFirstArticlesPage,
  getSeo,
  getTotalArticlesCount,
} from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeo("articles");

  if (!seo) return parseMetadata("Articles", APP_DESCRIPTION, "/articles");

  return parseMetadata(
    seo.title ?? "Articles",
    seo.description,
    "/articles",
    seo.image,
  );
}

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
        description="Kitchen know-how, ingredient guides and the stories behind our recipes."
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
