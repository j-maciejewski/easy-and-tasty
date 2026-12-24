import clsx from "clsx";
import { Info, Lightbulb, TriangleAlert } from "lucide-react";
import Link from "next/link";

import {
  ArticlesList,
  Banner,
  FullWidthWrapper,
  JsonLd,
  PRIORITY_CARDS,
  RecipeCard,
  RecipeCardFull,
  RecipesCarousel,
  RecipesGroupPreview,
  RecipesList,
  RetryImage,
  ScrollableRecipes,
  SectionHeading,
  TaxonomyGrid,
} from "@/components/app";
import { Separator } from "@/components/ui";
import { getYoutubeId, type HomeSection, type PageSection } from "@/constants";
import { DEFAULT_AVATAR } from "@/constants/avatars";
import {
  getArticlesForSection,
  getCategories,
  getCuisines,
  getRecentRecipeComments,
  getRecipesForSection,
} from "@/lib/data";

type Section = HomeSection | PageSection;
type Recipes = Awaited<ReturnType<typeof getRecipesForSection>>;
type Articles = Awaited<ReturnType<typeof getArticlesForSection>>;
type Comments = Awaited<ReturnType<typeof getRecentRecipeComments>>;
type TaxonomyItems = Awaited<ReturnType<typeof getCategories>>;

type SectionFeeds = {
  recipes: Map<string, Recipes>;
  articles: Map<string, Articles>;
  comments: Map<string, Comments>;
  taxonomies: { categories: TaxonomyItems; cuisines: TaxonomyItems };
};

const RECIPE_SECTION_TYPES = [
  "recipe_full_card",
  "recipe_grid",
  "recipe_carousel",
  "scrollable_recipes",
  "recipes_list",
] as const;

type RecipeSection = Extract<
  Section,
  { type: (typeof RECIPE_SECTION_TYPES)[number] }
>;

const isRecipeSection = (section: Section): section is RecipeSection =>
  (RECIPE_SECTION_TYPES as readonly string[]).includes(section.type);

export async function loadSectionFeeds(
  sections: Section[],
  excludeArticleSlug?: string,
): Promise<SectionFeeds> {
  const usesTaxonomy = (taxonomy: "categories" | "cuisines") =>
    sections.some(
      (section) =>
        (section.type === "taxonomy_grid" ||
          section.type === "recipes_group") &&
        section.taxonomy === taxonomy,
    );

  const [categories, cuisines] = await Promise.all([
    usesTaxonomy("categories") ? getCategories() : [],
    usesTaxonomy("cuisines") ? getCuisines() : [],
  ]);

  const feeds: SectionFeeds = {
    recipes: new Map(),
    articles: new Map(),
    comments: new Map(),
    taxonomies: { categories, cuisines },
  };

  await Promise.all(
    sections.map(async (section) => {
      if (section.type === "recent_comments") {
        feeds.comments.set(
          section.id,
          await getRecentRecipeComments(section.limit),
        );
        return;
      }

      if (section.type === "articles_list") {
        const articles = await getArticlesForSection(section.id, {
          mode: section.articleFeed?.mode ?? "most_recent",
          articleIds: (section.articleFeed?.articleIds ?? []).slice(0, 24),
          limit: section.articleFeed?.limit ?? 6,
        });
        feeds.articles.set(
          section.id,
          articles.filter((article) => article.slug !== excludeArticleSlug),
        );
        return;
      }

      if (!isRecipeSection(section)) return;

      const feedLimit = section.recipeFeed?.limit ?? 6;
      const recipes = await getRecipesForSection(section.id, {
        mode: section.recipeFeed?.mode ?? "random",
        recipeIds: (section.recipeFeed?.recipeIds ?? []).slice(0, 24),
        limit:
          section.type === "recipe_grid"
            ? Math.max(feedLimit, section.offset + section.limit)
            : feedLimit,
        maxTime: section.recipeFeed?.maxTime,
        difficulty: section.recipeFeed?.difficulty,
      });
      feeds.recipes.set(section.id, recipes);
    }),
  );

  return feeds;
}

/**
 * Renders the section types shared by the home page and article pages; returns
 * `undefined` for types the caller renders itself.
 */
export function renderFeedSection(
  section: Section,
  index: number,
  feeds: SectionFeeds,
  classNames: { banner?: string; grid: string },
) {
  const recipes = feeds.recipes.get(section.id) ?? [];

  switch (section.type) {
    case "banner":
      return (
        <FullWidthWrapper key={section.id} className={classNames.banner}>
          <Banner
            title={section.title}
            text={section.text}
            image={section.image}
            href={section.href}
            priority={index === 0}
          />
        </FullWidthWrapper>
      );
    case "recipe_full_card":
      if (!recipes.length) return null;
      return (
        <div key={section.id} className="flex flex-col gap-6">
          {recipes.map((recipe) => (
            <RecipeCardFull key={recipe.id} recipe={recipe} />
          ))}
        </div>
      );
    case "recipe_grid": {
      const recipeGrid = recipes.slice(
        section.offset,
        section.offset + section.limit,
      );
      if (!recipeGrid.length) return null;
      return (
        <div key={section.id} className={classNames.grid}>
          {recipeGrid.map((recipe, position) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              priority={index === 0 && position < PRIORITY_CARDS}
            />
          ))}
        </div>
      );
    }
    case "recipe_carousel":
      if (!recipes.length) return null;
      return (
        <RecipesCarousel
          key={section.id}
          recipes={recipes}
          priority={index === 0}
        />
      );
    case "articles_list":
      return (
        <ArticlesList
          key={section.id}
          heading={section.heading}
          subheading={section.subheading}
          articles={feeds.articles.get(section.id) ?? []}
        />
      );
    case "scrollable_recipes":
      return (
        <ScrollableRecipes
          key={section.id}
          recipes={recipes}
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
          recipes={recipes}
        />
      );
    case "separator":
      return <Separator key={section.id} orientation="horizontal" />;
    case "taxonomy_grid": {
      const items = feeds.taxonomies[section.taxonomy].slice(0, section.limit);
      if (!items.length) return null;
      return (
        <div key={section.id} className="flex flex-col">
          <SectionHeading
            heading={section.heading}
            subheading={section.subheading}
          />
          <TaxonomyGrid items={items} basePath={`/${section.taxonomy}`} />
        </div>
      );
    }
    case "recipes_group": {
      const group = feeds.taxonomies[section.taxonomy].find(
        ({ slug }) => slug === section.slug,
      );
      if (!group) return null;
      return (
        <RecipesGroupPreview
          key={section.id}
          taxonomy={section.taxonomy}
          group={group}
        />
      );
    }
    case "faq":
      return <FaqSection key={section.id} section={section} />;
    case "callout":
      return <Callout key={section.id} section={section} />;
    case "video":
      return <VideoEmbed key={section.id} section={section} />;
    case "recent_comments":
      return (
        <RecentComments
          key={section.id}
          section={section}
          comments={feeds.comments.get(section.id) ?? []}
        />
      );
  }
}

type SectionOf<T extends Section["type"]> = Extract<Section, { type: T }>;

const FaqSection = ({ section }: { section: SectionOf<"faq"> }) => (
  <section className="flex flex-col">
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: section.items.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }}
    />
    <SectionHeading heading={section.heading} subheading={section.subheading} />
    <div className="divide-border border-border divide-y border-y">
      {section.items.map(({ question, answer }) => (
        <details key={question} className="group py-4">
          <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
            {question}
            <span
              aria-hidden
              className="text-muted-foreground text-2xl leading-none transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="text-muted-foreground mt-3 max-w-[68ch] whitespace-pre-line">
            {answer}
          </p>
        </details>
      ))}
    </div>
  </section>
);

const calloutVariants = {
  tip: { icon: Lightbulb, label: "Tip", className: "bg-basil/10 border-basil" },
  note: { icon: Info, label: "Note", className: "bg-muted border-border" },
  warning: {
    icon: TriangleAlert,
    label: "Heads up",
    className: "bg-saffron/15 border-saffron",
  },
} as const;

const Callout = ({ section }: { section: SectionOf<"callout"> }) => {
  const { icon: Icon, label, className } = calloutVariants[section.variant];
  return (
    <aside
      className={clsx(
        "flex max-w-[68ch] gap-4 rounded-2xl border-l-4 px-5 py-4",
        className,
      )}
    >
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div>
        <p className="font-medium">{section.title || label}</p>
        <p className="mt-1 whitespace-pre-line">{section.text}</p>
      </div>
    </aside>
  );
};

const VideoEmbed = ({ section }: { section: SectionOf<"video"> }) => (
  <figure className="flex flex-col gap-3">
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${getYoutubeId(section.url)}`}
      title={section.title}
      loading="lazy"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      className="bg-muted aspect-video w-full rounded-3xl"
    />
    <figcaption className="text-muted-foreground text-sm">
      {section.title}
    </figcaption>
  </figure>
);

const RecentComments = ({
  section,
  comments,
}: {
  section: SectionOf<"recent_comments">;
  comments: Comments;
}) => {
  if (!comments.length) return null;
  return (
    <section className="flex flex-col">
      <SectionHeading
        heading={section.heading}
        subheading={section.subheading}
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {comments.map((comment) => (
          <li key={comment.id}>
            <Link
              href={`/recipe/${comment.recipe.slug}`}
              className="bg-card hover:bg-muted flex h-full gap-4 rounded-2xl border p-4 transition-colors"
            >
              <RetryImage
                src={comment.recipe.image}
                width={64}
                height={64}
                sizes="64px"
                alt=""
                loading="lazy"
                className="size-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="line-clamp-3">“{comment.text}”</p>
                <p className="text-muted-foreground mt-2 truncate text-sm">
                  <span aria-hidden>
                    {comment.userAvatar ?? DEFAULT_AVATAR}
                  </span>{" "}
                  {comment.userName ?? "A cook"} on{" "}
                  <span className="text-foreground font-medium">
                    {comment.recipe.title}
                  </span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
