import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import {
  ArticleComments,
  ArticlesList,
  Breadcrumbs,
  JsonLd,
  MarkdownContent,
  PreviewBanner,
  SharedHeroImage,
  Tracker,
} from "@/components/app";
import { type PageSection, parsePageSections } from "@/constants";
import { getArticle, getLatestArticles } from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";
import { getPagePreview, getPreviewPath } from "@/lib/preview";
import { getArticleStructuredData } from "@/lib/structuredData";
import { getImageTransitionName, withPlaceholderParam } from "@/lib/utils";
import { api } from "@/trpc/server";

import { loadSectionFeeds, renderFeedSection } from "../sections";

type ArticlePageProps = {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const loadArticle = async ({ params, searchParams }: ArticlePageProps) => {
  const preview = await getPagePreview(searchParams, "article");
  const page = preview
    ? await api.public.article.getArticlePreview(preview.token)
    : null;

  if (preview && page) return { page, preview };

  return {
    page: await getArticle((await params).slug.join("/")),
    preview: null,
  };
};

export async function generateMetadata(
  props: ArticlePageProps,
): Promise<Metadata> {
  const { page, preview } = await loadArticle(props);

  if (!page) return {};

  const metadata = parseMetadata(
    page.title,
    page.description,
    `/${page.slug}`,
    page.image,
    "article",
  );

  return preview
    ? { ...metadata, robots: { index: false, follow: false } }
    : metadata;
}

export async function generateStaticParams() {
  const pages = await api.public.article.getArticlesSlugs();

  return withPlaceholderParam(
    pages.map((page) => ({ slug: page.slug.split("/") })),
    { slug: ["_"] },
  );
}

export default async function (props: ArticlePageProps) {
  const { page, preview } = await loadArticle(props);

  if (
    page &&
    preview &&
    decodeURIComponent((await props.params).slug.join("/")).toLowerCase() !==
      page.slug.toLowerCase()
  ) {
    redirect(getPreviewPath("article", page.slug, preview.token));
  }

  const sections = parsePageSections(page?.content);

  const [latestArticles, feeds] = await Promise.all([
    getLatestArticles(6, page?.slug),
    loadSectionFeeds(sections, page?.slug),
  ]);

  if (!page) {
    notFound();
  }

  const formattedCreatedAt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(page.createdAt));

  const renderSection = (section: PageSection, index: number) =>
    section.type === "markdown" ? (
      <div
        key={section.id}
        className="prose prose-lg prose-stone prose-headings:font-display prose-a:text-primary prose-headings:tracking-tight prose-headings:font-medium prose-h3:text-2xl prose-h3:mt-12 prose-li:marker:text-muted-foreground prose-ol:marker:font-mono max-w-[68ch]"
      >
        <MarkdownContent>{section.content}</MarkdownContent>
      </div>
    ) : (
      renderFeedSection(section, index, feeds, {
        grid: "grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3",
      })
    );

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
      <div className="min-w-0">
        {preview ? (
          <PreviewBanner
            type="article"
            isPublished={!!page.publishedAt}
            path={page.publishedAt ? `/${page.slug}` : "/"}
          />
        ) : (
          <>
            <Tracker entityType="article" entityId={page.id} />
            <JsonLd data={getArticleStructuredData(page)} />
          </>
        )}
        <Breadcrumbs
          paths={[
            { label: "Articles", href: "/articles" },
            { label: page.title, href: `/${page.slug}`, active: true },
          ]}
          shareConfig={{
            path: `/${page.slug}`,
            text: "An article from Easy and Tasty",
            type: "article",
            id: page.id,
          }}
          structuredData={!preview}
        />
        <h1 className="font-display max-w-3xl text-4xl leading-[1.05] font-medium tracking-tight md:text-6xl">
          {page.title}
        </h1>
        <time
          dateTime={new Date(page.createdAt).toISOString()}
          className="text-muted-foreground mt-4 block text-sm"
        >
          {formattedCreatedAt}
        </time>
        {page.image && (
          <SharedHeroImage
            name={getImageTransitionName(page.slug)}
            containerClassName="bg-muted mt-8 overflow-hidden rounded-3xl"
            src={page.image}
            width={1200}
            height={675}
            alt={page.title}
            sizes="(max-width: 1024px) 100vw, 900px"
            preload
            fetchPriority="high"
            className="aspect-video w-full object-cover"
          />
        )}
        <div className="mt-10 space-y-10">{sections.map(renderSection)}</div>
        {!preview && <ArticleComments articleId={page.id} />}
      </div>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <ArticlesList heading="More to read" articles={latestArticles} />
      </aside>
    </div>
  );
}
