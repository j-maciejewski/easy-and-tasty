import { INGREDIENTS_HEADING, parseRecipeContent } from "@/utils";

type RecipeSections = {
  before: string;
  /** The ingredients heading and everything under it, sub-headings included */
  ingredients: string;
  after: string;
};

const HEADING = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/;
/** "**For the sauce:**" on a line of its own */
const BOLD_HEADING = /^\s{0,3}\*\*([^*]+)\*\*:?\s*$/;

/**
 * Splits recipe markdown around its ingredients section so only that part is
 * rendered with scalable quantities. The section runs from an "Ingredients"
 * heading to the next heading of the same or a higher level, so
 * "#### For the sauce" inside "### Ingredients" stays in it. Fenced code
 * blocks are skipped. Without such a heading, everything is `before`.
 */
export function splitIngredientsSection(markdown: string): RecipeSections {
  const lines = markdown.split(/(?<=\n)/);
  let start = -1;
  let level = 0;
  let end = lines.length;
  let inFence = false;

  for (const [index, line] of lines.entries()) {
    if (/^\s{0,3}(?:```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;

    const heading = line.match(HEADING);
    if (!heading) continue;

    const headingLevel = heading[1]!.length;
    if (start === -1) {
      const title = heading[2]!.replace(/[*_`]/g, "");
      if (INGREDIENTS_HEADING.test(title)) {
        start = index;
        level = headingLevel;
      }
    } else if (headingLevel <= level) {
      end = index;
      break;
    }
  }

  if (start === -1) return { before: markdown, ingredients: "", after: "" };

  return {
    before: lines.slice(0, start).join(""),
    ingredients: lines.slice(start, end).join(""),
    after: lines.slice(end).join(""),
  };
}

export type IngredientGroup = {
  /** Sub-heading such as "For the sauce"; null for the top of the section */
  title: string | null;
  items: string[];
};

/**
 * The ingredients section as plain-text lists, grouped by its sub-headings,
 * for the cook mode checklist. Empty groups are dropped.
 */
export function getIngredientGroups(markdown: string): IngredientGroup[] {
  const { ingredients } = splitIngredientsSection(markdown);
  const groups: IngredientGroup[] = [];
  let title: string | null = null;
  let chunk: string[] = [];

  const flush = () => {
    // parseRecipeContent reads lists under an "Ingredients" heading
    const items = parseRecipeContent(
      `# Ingredients\n${chunk.join("\n")}`,
    ).ingredients;
    if (items.length > 0) groups.push({ title, items });
  };

  for (const [index, line] of ingredients.split(/\r?\n/).entries()) {
    const heading = line.match(HEADING) ?? line.match(BOLD_HEADING);
    if (heading && index > 0) {
      flush();
      title = heading.at(-1)!.replace(/[*_`]/g, "").replace(/:$/, "").trim();
      chunk = [];
    } else if (!heading) {
      chunk.push(line);
    }
  }
  flush();

  return groups;
}
