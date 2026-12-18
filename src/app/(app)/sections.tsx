import clsx from "clsx";
import { Info, Lightbulb, TriangleAlert } from "lucide-react";

import {
  ArticlesList,
  Banner,
  FullWidthWrapper,
  RecipeCard,
  RecipeCardFull,
  RecipesCarousel,
  RecipesList,
  ScrollableRecipes,
} from "@/components/app";
import { Separator } from "@/components/ui";
import { getYoutubeId, type HomeSection, type PageSection } from "@/constants";
import { getArticlesForSection, getRecipesForSection } from "@/lib/data";

type Section = HomeSection | PageSection;
type Recipes = Awaited<ReturnType<typeof getRecipesForSection>>;
type Articles = Awaited<ReturnType<typeof getArticlesForSection>>;

export type SectionFeeds = {
  recipes: Map<string, Recipes>;
  articles: Map<string, Articles>;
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
  const feeds: SectionFeeds = { recipes: new Map(), articles: new Map() };

  await Promise.all(
    sections.map(async (section) => {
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
        <div key={section.id} className="space-y-6">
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
          {recipeGrid.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      );
    }
    case "recipe_carousel":
      return <RecipesCarousel key={section.id} recipes={recipes} />;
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
    case "callout":
      return <Callout key={section.id} section={section} />;
    case "video":
      return <VideoEmbed key={section.id} section={section} />;
  }
}

const calloutVariants = {
  tip: { icon: Lightbulb, label: "Tip", className: "bg-basil/10 border-basil" },
  note: { icon: Info, label: "Note", className: "bg-muted border-border" },
  warning: {
    icon: TriangleAlert,
    label: "Heads up",
    className: "bg-saffron/15 border-saffron",
  },
} as const;

const Callout = ({
  section,
}: {
  section: Extract<Section, { type: "callout" }>;
}) => {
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

const VideoEmbed = ({
  section,
}: {
  section: Extract<Section, { type: "video" }>;
}) => (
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
