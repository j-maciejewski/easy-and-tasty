import { parser, RuleType } from "markdown-to-jsx";

import {
  type HomeSection,
  type PageSection,
  parsePageSections,
} from "@/constants";
import { RESERVED_SLUGS } from "@/constants/formSchemas";

type Item = { id: number; slug: string; publishedAt: Date | null };

type ContentItem = Item & {
  title: string;
  image: string | null;
  content: string;
};

type Taxonomy = { items: Item[]; links: { recipeId: number; id: number }[] };

export interface SiteContent {
  siteUrl: string;
  recipes: (ContentItem & { time: number; difficulty: string })[];
  /** Newest first, the order article sections show them in. */
  articles: ContentItem[];
  categories: Taxonomy;
  cuisines: Taxonomy;
  menus: Item[];
  homeSections: HomeSection[];
}

export interface BrokenItem {
  type: "recipe" | "article" | "home";
  id: number;
  title: string;
  isPublished: boolean;
  issues: string[];
}

/** Every link the rendered markdown has, including reference and HTML links. */
const collectLinks = (node: unknown): string[] => {
  if (Array.isArray(node)) return node.flatMap(collectLinks);
  if (!node || typeof node !== "object") return [];

  const { type, tag, target, attrs } = node as {
    type?: string | number;
    tag?: string;
    target?: unknown;
    attrs?: { href?: unknown };
  };
  const href =
    type === RuleType.link ? target : tag === "a" ? attrs?.href : undefined;

  return [
    ...(typeof href === "string" ? [href] : []),
    ...Object.values(node).flatMap(collectLinks),
  ];
};

const getMarkdownLinks = (markdown: string) => collectLinks(parser(markdown));

const getSectionLabel = (section: HomeSection | PageSection) => {
  const title =
    "heading" in section
      ? section.heading
      : "title" in section
        ? section.title
        : undefined;
  const type = section.type.replaceAll("_", " ");

  return title
    ? `"${title}" section`
    : `${type.charAt(0).toUpperCase()}${type.slice(1)} section`;
};

const getPickIssues = (ids: number[], items: Item[], noun: string) => {
  const byId = new Map(items.map((item) => [item.id, item]));
  const picked = [...new Set(ids)];
  const deleted = picked.filter((id) => !byId.has(id)).length;
  const drafts = picked.filter((id) => byId.get(id)?.publishedAt === null);
  const count = (total: number) =>
    `${total} hand-picked ${noun}${total === 1 ? "" : "s"}`;

  return [
    ...(deleted
      ? [`${count(deleted)} no longer exist${deleted === 1 ? "s" : ""}`]
      : []),
    ...(drafts.length
      ? [
          `${count(drafts.length)} ${drafts.length === 1 ? "isn't" : "aren't"} published`,
        ]
      : []),
  ];
};

export const findBrokenContent = ({
  siteUrl,
  recipes,
  articles,
  categories,
  cuisines,
  menus,
  homeSections,
}: SiteContent): BrokenItem[] => {
  const taxonomies = { categories, cuisines };
  const toStatuses = (items: Item[]) =>
    new Map(items.map(({ slug, publishedAt }) => [slug, !!publishedAt]));
  const articleStatuses = toStatuses(articles);
  const statusesByRoute = new Map([
    ["recipe", toStatuses(recipes)],
    ["categories", toStatuses(categories.items)],
    ["cuisines", toStatuses(cuisines.items)],
    ["menus", toStatuses(menus)],
  ]);
  const publishedRecipes = recipes.filter(({ publishedAt }) => publishedAt);
  const publishedArticles = articles.filter(({ publishedAt }) => publishedAt);

  const getLinkIssue = (href: string, pagePath: string) => {
    let path: string;
    try {
      const url = new URL(href, new URL(pagePath, siteUrl));
      if (url.origin !== new URL(siteUrl).origin) return;
      path = decodeURIComponent(url.pathname).replace(/(?<=.)\/+$/, "");
    } catch {
      return `Link "${href}" isn't a valid address`;
    }

    // "#anchor" links resolve to the page itself; dots mean files such as /logo.png
    if (path === pagePath || path.includes(".")) return;

    const [route = "", ...rest] = path.slice(1).split("/");
    const statuses = rest.length ? statusesByRoute.get(route) : undefined;
    if (!statuses && (!route || RESERVED_SLUGS.includes(route))) return;

    const isPublished = statuses
      ? statuses.get(rest.join("/"))
      : articleStatuses.get(path.slice(1));

    if (isPublished) return;
    return `Links to ${path}, which ${isPublished === undefined ? "doesn't exist" : "isn't published"}`;
  };

  const getSectionProblems = (
    section: HomeSection | PageSection,
    articleId?: number,
  ): string[] => {
    const nothing = (isEmpty: boolean) =>
      isEmpty ? ["has nothing to show"] : [];

    switch (section.type) {
      case "recipe_full_card":
      case "recipe_grid":
      case "recipe_carousel":
      case "scrollable_recipes":
      case "recipes_list": {
        const feed = section.recipeFeed;
        const pickedIds = feed?.mode === "specific" ? feed.recipeIds : null;
        const shown = publishedRecipes.filter(
          ({ id, time, difficulty }) =>
            (!pickedIds || pickedIds.includes(id)) &&
            (!feed?.maxTime || time <= feed.maxTime) &&
            (!feed?.difficulty || difficulty === feed.difficulty),
        );
        const offset = section.type === "recipe_grid" ? section.offset : 0;

        return [
          ...getPickIssues(pickedIds ?? [], recipes, "recipe"),
          ...nothing(shown.length <= offset),
        ];
      }
      case "articles_list": {
        const feed = section.articleFeed;
        const pickedIds = feed?.mode === "specific" ? feed.articleIds : null;
        // A page leaves itself out of its own list, after the limit is applied
        const shown = publishedArticles
          .filter(({ id }) => !pickedIds || pickedIds.includes(id))
          .slice(0, feed?.limit ?? 6)
          .filter(({ id }) => id !== articleId);

        return [
          ...getPickIssues(pickedIds ?? [], articles, "article"),
          ...nothing(!shown.length),
        ];
      }
      case "taxonomy_grid":
        return nothing(
          !taxonomies[section.taxonomy].items.some(
            ({ publishedAt }) => publishedAt,
          ),
        );
      case "recipes_group": {
        const { items, links } = taxonomies[section.taxonomy];
        const group = items.find(({ slug }) => slug === section.slug);
        const noun = section.taxonomy === "cuisines" ? "cuisine" : "category";

        if (!group?.publishedAt)
          return [
            `the ${noun} "${section.slug}" ${group ? "isn't published" : "doesn't exist"}`,
          ];

        const recipeIds = new Set(
          links.filter(({ id }) => id === group.id).map((l) => l.recipeId),
        );
        return nothing(!publishedRecipes.some(({ id }) => recipeIds.has(id)));
      }
      default:
        return [];
    }
  };

  const getSectionsIssues = (
    sections: (HomeSection | PageSection)[],
    pagePath: string,
    articleId?: number,
  ) =>
    sections.flatMap((section) => [
      ...getSectionProblems(section, articleId).map(
        (problem) => `${getSectionLabel(section)}: ${problem}`,
      ),
      ...(section.type === "markdown"
        ? getMarkdownLinks(section.content)
        : section.type === "banner"
          ? [section.href]
          : []
      ).map((href) => getLinkIssue(href, pagePath)),
    ]);

  const categorized = new Set(categories.links.map((l) => l.recipeId));
  const withCuisine = new Set(cuisines.links.map((l) => l.recipeId));

  const toItem = (
    type: BrokenItem["type"],
    { id, title, isPublished }: Omit<BrokenItem, "type" | "issues">,
    issues: (string | false | undefined)[],
  ): BrokenItem => ({
    type,
    id,
    title,
    isPublished,
    issues: [...new Set(issues.filter((issue) => !!issue) as string[])],
  });

  const items = [
    toItem(
      "home",
      { id: 0, title: "Home page", isPublished: true },
      getSectionsIssues(homeSections, "/"),
    ),
    ...recipes.map((recipe) =>
      toItem("recipe", { ...recipe, isPublished: !!recipe.publishedAt }, [
        !recipe.image?.trim() && "No image",
        !recipe.content.trim() && "No content",
        !categorized.has(recipe.id) && "No category",
        !withCuisine.has(recipe.id) && "No cuisine",
        ...getMarkdownLinks(recipe.content).map((href) =>
          getLinkIssue(href, `/recipe/${recipe.slug}`),
        ),
      ]),
    ),
    ...articles.map((article) => {
      const sections = parsePageSections(article.content);

      return toItem(
        "article",
        { ...article, isPublished: !!article.publishedAt },
        [
          !article.image?.trim() && "No image",
          sections.every(
            (section) => section.type === "markdown" && !section.content.trim(),
          ) && "No content",
          ...getSectionsIssues(sections, `/${article.slug}`, article.id),
        ],
      );
    }),
  ];

  // What readers can see comes first
  return items
    .filter(({ issues }) => issues.length)
    .sort(
      (a, b) =>
        Number(b.isPublished) - Number(a.isPublished) ||
        a.title.localeCompare(b.title),
    );
};
