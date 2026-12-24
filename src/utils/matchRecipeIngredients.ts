import { getIngredientName, INGREDIENTS } from "@/constants/ingredients";

import { parseRecipeContent } from "./parseRecipeContent";
import { repeatSharedNoun, singularize } from "./scaleIngredient";

/** Names that hold an ingredient's name but aren't one */
const NOT_INGREDIENTS = [
  "butter muslin",
  "egg sized",
  "hazelnut sized",
  "olive sized",
  "pea sized",
  "walnut sized",
  "size of a walnut",
];

/** What a line is for, and what it isn't: "salt, for the pasta water", "without egg" */
const ASIDE = /\b(?:for|without|not|no)\b[^,;()]*/gi;
const GARNISH = /\b(?:optional|to serve|to garnish|for garnish|to decorate)\b/i;
/** "50 g Parmesan, plus extra to serve" isn't a garnish */
const EXTRA = /\b(?:plus|extra|more)\b/i;

/** The words of each unpunctuated stretch of text, without accents */
const toPhrases = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/ł/g, "l")
    .replace(/['’]s?\b/g, "")
    .split(/[^\p{L}\s-]+/u)
    .map((phrase) => phrase.match(/\p{L}+/gu) ?? []);

const singular = (words: string[]) => words.map(singularize).join(" ");

const byName = new Map<string, string | null>();
const names = Object.entries(INGREDIENTS).flatMap(
  ([slug, { name = slug, aliases = [] }]) =>
    [slug, name, ...aliases].map(
      (name) => [slug, toPhrases(name).flat()] as const,
    ),
);
for (const [slug, words] of names) byName.set(words.join(" "), slug);
// Only where no name is spelled that way: "peppers" are vegetables, "pepper" is the spice
for (const [slug, words] of names) {
  const name = singular(words);
  if (!byName.has(name)) byName.set(name, slug);
}
for (const name of NOT_INGREDIENTS) {
  byName.set(singular(name.split(" ")), null);
}
const MAX_WORDS = Math.max(
  ...[...byName.keys()].map((name) => name.split(" ").length),
);

/** Slugs of the ingredients named in the text; the longest name wins, so coconut milk isn't milk */
const findNames = (text: string): string[] =>
  toPhrases(text).flatMap((words) => {
    const found: string[] = [];
    for (let start = 0; start < words.length; ) {
      let size = Math.min(MAX_WORDS, words.length - start);
      let slug: string | null | undefined;
      for (; size > 0; size--) {
        const phrase = words.slice(start, start + size);
        slug = byName.get(phrase.join(" ")) ?? byName.get(singular(phrase));
        if (slug !== undefined) break;
      }
      if (slug) found.push(slug);
      start += Math.max(size, 1);
    }
    return found;
  });

export function matchIngredientLine(line: string) {
  const found = new Set(findNames(repeatSharedNoun(line.replace(ASIDE, " "))));
  // "1 head of garlic (10 cloves)"
  if (found.has("garlic")) found.delete("cloves");
  return [...found];
}

export type RecipeIngredient = {
  ingredient: string;
  /** Worth finding the recipe by, unlike staples, garnishes and the chicken in chicken stock */
  main: boolean;
};

type RecipeText = { title: string; content: string };

/** Every catalogue ingredient in a recipe's ingredient list, the ones in its title first */
export function matchRecipeIngredients({
  title,
  content,
}: RecipeText): RecipeIngredient[] {
  const inTitle = new Set(findNames(title));
  const found = new Map<string, boolean>();

  const add = (slug: string, main: boolean) => {
    if (found.has(slug) && (found.get(slug) || !main)) return;
    found.set(slug, main);
    const { is = [], contains = [] } = INGREDIENTS[slug]!;
    for (const parent of is) add(parent, main);
    for (const part of contains) add(part, false);
  };

  for (const line of parseRecipeContent(content).ingredients) {
    const isGarnish = GARNISH.test(line) && !EXTRA.test(line);
    for (const slug of matchIngredientLine(line)) {
      add(
        slug,
        inTitle.has(slug) || (!isGarnish && !INGREDIENTS[slug]!.staple),
      );
    }
  }

  return [...found]
    .map(([ingredient, main]) => ({ ingredient, main }))
    .sort(
      (a, b) =>
        Number(inTitle.has(b.ingredient)) - Number(inTitle.has(a.ingredient)),
    );
}

const MAX_LINKED_INGREDIENTS = 3;

/** The few ingredients a recipe page links to: feta rather than cheese */
export function getLinkedIngredients(recipe: RecipeText) {
  const slugs = matchRecipeIngredients(recipe)
    .filter(({ main }) => main)
    .map(({ ingredient }) => ingredient);
  const broader = new Set(slugs.flatMap((slug) => INGREDIENTS[slug]!.is ?? []));

  return slugs
    .filter((slug) => !broader.has(slug))
    .slice(0, MAX_LINKED_INGREDIENTS)
    .map((slug) => ({ slug, name: getIngredientName(slug) }));
}
