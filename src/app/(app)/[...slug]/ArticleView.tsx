import {
  ArticleComments,
  ArticlesList,
  Breadcrumbs,
  JsonLd,
  MarkdownContent,
  PreviewBanner,
  ShareDialog,
  SharedHeroImage,
  Tracker,
} from "@/components/app";
import { Path } from "@/config/paths";
import { type PageSection, parsePageSections } from "@/constants";
import { type getArticle, getLatestArticles } from "@/lib/data";
import { getArticleStructuredData } from "@/lib/structuredData";
import { getImageTransitionName } from "@/lib/utils";
import { TRPCReactProvider } from "@/trpc/react";
import { readingMinutes } from "@/utils";

import { loadSectionFeeds, renderFeedSection } from "../sections";
import { KitchenConversions } from "./KitchenConversions";

interface ArticleViewProps {
  page: NonNullable<Awaited<ReturnType<typeof getArticle>>>;
  preview?: boolean;
}

/** The article page, shared by the public route and the editor preview */
export async function ArticleView({ page, preview = false }: ArticleViewProps) {
  const sections = parsePageSections(page.content);

  const [latestArticles, feeds] = await Promise.all([
    getLatestArticles(6, page.slug),
    loadSectionFeeds(sections, page.slug),
  ]);

  const formattedCreatedAt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(page.createdAt));

  const minutes = readingMinutes(
    sections
      .map((section) => (section.type === "markdown" ? section.content : ""))
      .join(" "),
  );

  const renderSection = (section: PageSection, index: number) =>
    section.type === "markdown" ? (
      <div
        key={section.id}
        className="link-slide prose prose-lg prose-stone prose-headings:font-display prose-a:text-primary prose-headings:tracking-tight prose-headings:font-medium prose-h3:text-2xl prose-h3:mt-12 prose-li:marker:text-muted-foreground prose-ol:marker:font-display prose-ol:marker:font-semibold prose-ol:marker:text-primary! max-w-[68ch]"
      >
        <MarkdownContent>{section.content}</MarkdownContent>
      </div>
    ) : (
      renderFeedSection(section, index, feeds, {
        grid: "grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3",
      })
    );

  return (
    <TRPCReactProvider>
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
              <div
                aria-hidden
                className="read-progress bg-primary pointer-events-none fixed inset-x-0 top-0 z-60 h-[3px] print:hidden"
              />
              <Tracker entityType="article" entityId={page.id} />
              <JsonLd data={getArticleStructuredData(page)} />
            </>
          )}
          <Breadcrumbs
            paths={[
              { label: "Articles", href: "/articles" },
              { label: page.title, href: `/${page.slug}`, active: true },
            ]}
            structuredData={!preview}
          >
            <ShareDialog
              shareConfig={{
                path: `/${page.slug}`,
                text: "An article from Easy and Tasty",
                type: "article",
                id: page.id,
              }}
            />
          </Breadcrumbs>
          <h1 className="font-display max-w-3xl text-4xl leading-[1.05] font-medium tracking-tight md:text-6xl">
            {page.title}
          </h1>
          <p className="text-muted-foreground mt-4 text-sm">
            <time dateTime={new Date(page.createdAt).toISOString()}>
              {formattedCreatedAt}
            </time>
            <span aria-hidden> · </span>
            <span>{minutes} min read</span>
          </p>
          {page.image && (
            <SharedHeroImage
              name={getImageTransitionName(page.slug)}
              containerClassName="bg-muted mt-8 overflow-hidden rounded-3xl print:mt-6 print:max-w-[12cm] print:rounded-xl"
              src={page.image}
              width={1200}
              height={675}
              alt={page.title}
              sizes="(min-width: 1280px) 872px, (min-width: 1024px) calc(100vw - 25.5rem), calc(100vw - 2rem)"
              preload
              fetchPriority="high"
              className="aspect-video w-full object-cover"
            />
          )}
          <div className="mt-10 space-y-10">
            {renderSection(sections[0]!, 0)}
            {`/${page.slug}` === Path.KITCHEN_CONVERSIONS && (
              <KitchenConversions />
            )}
            {sections
              .slice(1)
              .map((section, index) => renderSection(section, index + 1))}
          </div>
          {!preview && (
            <div className="print:hidden">
              <ArticleComments articleId={page.id} />
            </div>
          )}
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start print:hidden">
          <ArticlesList heading="More to read" articles={latestArticles} />
        </aside>
      </div>
    </TRPCReactProvider>
  );
}
