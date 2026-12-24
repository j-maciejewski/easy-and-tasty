import { parser, RuleType } from "markdown-to-jsx";

import {
  type HomeSection,
  type PageSection,
  parsePageSections,
} from "@/constants";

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

export const getMarkdownLinks = (markdown: string) =>
  collectLinks(parser(markdown));

export const getSectionLinks = (section: HomeSection | PageSection) =>
  section.type === "markdown"
    ? getMarkdownLinks(section.content)
    : section.type === "banner"
      ? [section.href]
      : [];

/** The path a link opens on this site, or undefined for other sites. Throws when the address is invalid. */
export const getSitePath = (
  href: string,
  pagePath: string,
  siteUrl: string,
) => {
  const url = new URL(href, new URL(pagePath, siteUrl));
  if (url.origin !== new URL(siteUrl).origin) return;
  return decodeURIComponent(url.pathname).replace(/(?<=.)\/+$/, "");
};

/** The recipes an article links to or shows in a hand-picked list. */
export const getMentionedRecipes = (
  { slug, content }: { slug: string; content: string },
  siteUrl: string,
) => {
  const sections = parsePageSections(content);

  return {
    recipeSlugs: sections.flatMap(getSectionLinks).flatMap((href) => {
      try {
        const path = getSitePath(href, `/${slug}`, siteUrl);
        return path?.startsWith("/recipe/")
          ? [path.slice("/recipe/".length)]
          : [];
      } catch {
        return [];
      }
    }),
    recipeIds: sections.flatMap((section) =>
      "recipeFeed" in section && section.recipeFeed?.mode === "specific"
        ? section.recipeFeed.recipeIds
        : [],
    ),
  };
};
