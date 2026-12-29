type ParsedRecipeContent = {
  ingredients: string[];
  instructions: string[];
};

export const INGREDIENTS_HEADING = /^\W*ingredients?\W*(?:\(.*\)\W*)?$/i;
const INSTRUCTIONS_HEADING =
  /^\W*(?:instructions?|directions?|method|steps?)\W*(?:\(.*\)\W*)?$/i;

const THEMATIC_BREAK = /^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/;

const toPlainText = (text: string) =>
  text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(\*|_)(.+?)\1/g, "$2")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

/**
 * For schema.org `recipeIngredient` / `recipeInstructions`. A section ends at the next heading of
 * the same or a higher level, so "#### Dough" inside "### Instructions" stays in it. Prose and
 * sub-headings written as bold paragraphs (`**For the sauce:**`) are skipped. Items nested under
 * an instruction are joined onto it, as part of that step.
 */
export function parseRecipeContent(markdown: string): ParsedRecipeContent {
  const result: ParsedRecipeContent = { ingredients: [], instructions: [] };
  let current: string[] | null = null;
  let level = 0;
  let lastItemIndex = -1;
  /** Column where the last step's text starts; items from there on are nested */
  let contentColumn = 0;

  for (const rawLine of markdown.split(/\r?\n/)) {
    // A step's photo is not part of what cook mode and search engines read out
    const line: string =
      current === result.instructions
        ? rawLine.replace(/\s*!\[[^\]]*\]\([^)]*\)/g, "")
        : rawLine;
    const heading = line.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (heading) {
      const headingLevel = heading[1]!.length;
      const title = toPlainText(heading[2] ?? "")
        .replace(/:$/, "")
        .trim();
      const section = INGREDIENTS_HEADING.test(title)
        ? result.ingredients
        : INSTRUCTIONS_HEADING.test(title)
          ? result.instructions
          : null;
      if (section || !current || headingLevel <= level) {
        current = section;
        level = headingLevel;
      }
      lastItemIndex = -1;
      continue;
    }

    if (!current) continue;

    if (THEMATIC_BREAK.test(line)) {
      lastItemIndex = -1;
      continue;
    }

    const item = line
      .replace(/^\s+/, (indent) => indent.replaceAll("\t", "    "))
      .match(/^((\s*)(?:[*+-]|\d+[.)])\s+)(.*)$/);
    if (item) {
      const text = toPlainText(item[3] ?? "");
      if (!text) continue;

      const step = current[lastItemIndex];
      if (
        current === result.instructions &&
        step &&
        item[2]!.length >= contentColumn
      ) {
        const separator = /[.,:;!?]$/.test(step) ? " " : ", ";
        current[lastItemIndex] = step + separator + text;
        continue;
      }

      current.push(text);
      lastItemIndex = current.length - 1;
      contentColumn = item[1]!.length;
      continue;
    }

    // Indented continuation of the previous list item
    if (lastItemIndex >= 0 && /^\s{2,}\S/.test(line)) {
      current[lastItemIndex] = `${current[lastItemIndex]} ${toPlainText(line)}`;
      continue;
    }

    if (line.trim()) lastItemIndex = -1;
  }

  return result;
}
