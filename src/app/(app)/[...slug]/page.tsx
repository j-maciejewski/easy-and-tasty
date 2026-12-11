import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ViewTransition } from "react";

import { ArticleComments } from "@/components/app/ArticleComments";
import { ArticlesList } from "@/components/app/ArticlesList";
import { Banner } from "@/components/app/Banner";
import { Breadcrumbs } from "@/components/app/Breadcrumbs";
import { FullWidthWrapper } from "@/components/app/FullWidthWrapper";
import { JsonLd } from "@/components/app/JsonLd";
import { MarkdownContent } from "@/components/app/MarkdownComponent";
import { PreviewBanner } from "@/components/app/PreviewBanner";
import { RecipeCard } from "@/components/app/RecipeCards/RecipeCard";
import { RecipeCardFull } from "@/components/app/RecipeCards/RecipeCardFull";
import { RecipesCarousel } from "@/components/app/RecipesCarousel";
import { RecipesList } from "@/components/app/RecipesList";
import { RetryImage } from "@/components/app/RetryImage";
import { ScrollableRecipes } from "@/components/app/ScrollableRecipes";
import { Tracker } from "@/components/app/Tracker";
import { Separator } from "@/components/ui/separator";
import { type PageSection, parsePageSections } from "@/constants/pageSections";
import {
  getArticle,
  getArticlesForSection,
  getLatestArticles,
  getRecipesForSection,
} from "@/lib/data";
import { parseMetadata } from "@/lib/metadata";
import { getPagePreview, getPreviewPath } from "@/lib/preview";
import { getArticleStructuredData } from "@/lib/structuredData";
import { getImageTransitionName, parseSlug } from "@/lib/utils";
import { api } from "@/trpc/server";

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
    page: await getArticle(parseSlug((await params).slug)),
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

  return pages.map((page) => ({
    slug: page.slug.split("/"),
  }));
}

export default async function (props: ArticlePageProps) {
  const { page, preview } = await loadArticle(props);

  if (
    page &&
    preview &&
    decodeURIComponent(parseSlug((await props.params).slug)).toLowerCase() !==
      page.slug.toLowerCase()
  ) {
    redirect(getPreviewPath("article", page.slug, preview.token));
  }

  const sections = parsePageSections(page?.content);

  const sectionRecipesMap = new Map<
    string,
    Awaited<ReturnType<typeof getRecipesForSection>>
  >();
  const sectionArticlesMap = new Map<
    string,
    Awaited<ReturnType<typeof getArticlesForSection>>
  >();

  const recipeSectionsLoaded = Promise.all(
    sections.map(async (section) => {
      if (
        section.type !== "recipe_full_card" &&
        section.type !== "recipe_grid" &&
        section.type !== "recipe_carousel" &&
        section.type !== "scrollable_recipes" &&
        section.type !== "recipes_list"
      ) {
        return;
      }

      const requestedLimit =
        section.type === "recipe_grid"
          ? Math.max(
              section.recipeFeed?.limit ?? 6,
              section.offset + section.limit,
            )
          : (section.recipeFeed?.limit ?? 6);

      const sectionRecipes = await getRecipesForSection(section.id, {
        mode: section.recipeFeed?.mode ?? "random",
        recipeIds: (section.recipeFeed?.recipeIds ?? []).slice(0, 24),
        limit: requestedLimit,
      });

      sectionRecipesMap.set(section.id, sectionRecipes);
    }),
  );

  const articleSectionsLoaded = Promise.all(
    sections.map(async (section) => {
      if (section.type !== "articles_list") {
        return;
      }

      const sectionArticles = await getArticlesForSection(section.id, {
        mode: section.articleFeed?.mode ?? "most_recent",
        articleIds: (section.articleFeed?.articleIds ?? []).slice(0, 24),
        limit: section.articleFeed?.limit ?? 6,
      });

      sectionArticlesMap.set(
        section.id,
        sectionArticles.filter((article) => article.slug !== page?.slug),
      );
    }),
  );

  const [latestArticles] = await Promise.all([
    getLatestArticles(6, page?.slug),
    recipeSectionsLoaded,
    articleSectionsLoaded,
  ]);

  if (!page) {
    notFound();
  }

  const formattedCreatedAt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(page.createdAt));

  function renderSection(section: PageSection, index: number) {
    switch (section.type) {
      case "markdown":
        return (
          <div
            key={section.id}
            className="prose prose-lg prose-stone prose-headings:font-display prose-a:text-primary prose-headings:tracking-tight prose-li:marker:text-primary max-w-[68ch]"
          >
            <MarkdownContent>{section.content}</MarkdownContent>
          </div>
        );
      case "banner":
        return (
          <FullWidthWrapper key={section.id}>
            <Banner
              title={section.title}
              text={section.text}
              image={section.image}
              href={section.href}
              priority={index === 0}
            />
          </FullWidthWrapper>
        );
      case "recipe_full_card": {
        const sectionRecipes = sectionRecipesMap.get(section.id) ?? [];
        if (!sectionRecipes.length) return null;

        return (
          <div key={section.id} className="space-y-6">
            {sectionRecipes.map((recipe) => (
              <RecipeCardFull key={recipe.id} recipe={recipe} />
            ))}
          </div>
        );
      }
      case "recipe_grid": {
        const sectionRecipes = sectionRecipesMap.get(section.id) ?? [];
        const recipeGrid = sectionRecipes.slice(
          section.offset,
          section.offset + section.limit,
        );
        if (!recipeGrid?.length) return null;

        return (
          <div
            key={section.id}
            className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3"
          >
            {recipeGrid.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        );
      }
      case "recipe_carousel":
        return (
          <RecipesCarousel
            key={section.id}
            recipes={sectionRecipesMap.get(section.id) ?? []}
          />
        );
      case "articles_list":
        return (
          <ArticlesList
            key={section.id}
            heading={section.heading}
            subheading={section.subheading}
            articles={sectionArticlesMap.get(section.id) ?? []}
          />
        );
      case "scrollable_recipes":
        return (
          <ScrollableRecipes
            key={section.id}
            recipes={sectionRecipesMap.get(section.id) ?? []}
            heading={section.heading}
            subheading={section.subheading}
          />
        );
      case "recipes_list":
        return (
          <RecipesList
            key={section.id}
            heading={section.heading}
            subheading={section.subheading}
            recipes={sectionRecipesMap.get(section.id) ?? []}
          />
        );
      case "separator":
        return <Separator key={section.id} orientation="horizontal" />;
    }
  }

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
            text: "Check out this awesome article!",
            type: "article",
            id: page.id,
          }}
          structuredData={!preview}
        />
        <h1 className="font-display max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight md:text-6xl">
          {page.title}
        </h1>
        <time
          dateTime={new Date(page.createdAt).toISOString()}
          className="text-muted-foreground mt-4 block text-sm"
        >
          {formattedCreatedAt}
        </time>
        {page.image && (
          <ViewTransition
            name={getImageTransitionName(page.slug)}
            share="morph"
            default="none"
          >
            <div className="bg-muted mt-8 overflow-hidden rounded-3xl">
              <RetryImage
                src={page.image}
                width={1200}
                height={675}
                alt={page.title}
                sizes="(max-width: 1024px) 100vw, 900px"
                preload
                fetchPriority="high"
                className="aspect-video w-full object-cover"
              />
            </div>
          </ViewTransition>
        )}
        <div className="mt-10 space-y-10">
          {sections.map((section, index) => renderSection(section, index))}
        </div>
        {!preview && <ArticleComments articleId={page.id} />}
      </div>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <ArticlesList heading="More to read" articles={latestArticles} />
      </aside>
    </div>
  );
}
