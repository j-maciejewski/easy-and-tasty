import { Metadata } from "next";
import { notFound } from "next/navigation";

import { getArticle } from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";
import { withPlaceholderParam } from "@/lib/utils";
import { api } from "@/trpc/server";

import { ArticleView } from "./ArticleView";

// Unknown slugs wait for their static render instead of getting the App Shell
// first, so notFound() still answers 404.
export const ensureStatic = "navigation";

type ArticlePageProps = PageProps<"/[...slug]">;

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const page = await getArticle((await params).slug.join("/"));

  if (!page) return {};

  return parseMetadata(
    page.title,
    page.description,
    `/${page.slug}`,
    page.image,
    "article",
  );
}

export async function generateStaticParams() {
  const pages = await api.public.article.getArticlesSlugs();

  return withPlaceholderParam(
    pages.map((page) => ({ slug: page.slug.split("/") })),
    { slug: ["_"] },
  );
}

export default async function ({ params }: ArticlePageProps) {
  const page = await getArticle((await params).slug.join("/"));

  if (!page) {
    notFound();
  }

  return <ArticleView page={page} />;
}
