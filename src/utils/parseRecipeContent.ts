type ParsedRecipeContent = {
  ingredients: string[];
  instructions: string[];
};

export const INGREDIENTS_HEADING = /^\W*ingredients?\W*(?:\(.*\)\W*)?$/i;
const INSTRUCTIONS_HEADING =
  /^\W*(?:instructions?|directions?|method|steps?)\W*(?:\(.*\)\W*)?$/i;

const THEMATIC_BREAK = /^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/;

// Strips inline markdown (bold, italics, code, links) down to plain text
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
 * Extracts ingredient and instruction lists from recipe markdown for
 * schema.org `recipeIngredient` / `recipeInstructions`.
 *
 * A section starts at any heading (`#`–`######`) whose text, ignoring a
 * trailing colon, a parenthetical ("(serves 4)") and inline formatting, is "Ingredients" or
 * "Instructions"/"Directions"/"Method"/"Steps", and ends at the next heading
 * of the same or a higher level, so "#### Dough" inside "### Instructions"
 * stays in it.
 * Only list items (`*`, `-`, `+` or `1.`/`1)`) are collected; sub-headings
 * written as bold paragraphs (`**For the sauce:**`) and prose are skipped.
 * Wrapped list items (indented continuation lines) are joined, and so are items
 * nested under an instruction, which are part of that step.
 *
 * Examples:
 * - "### Ingredients:\n\n* 200 g spaghetti\n* 2 eggs"
 *     → ingredients ["200 g spaghetti", "2 eggs"]
 * - "### Ingredients:\n\n**For the sauce:**\n\n* 2 tbsp fish sauce"
 *     → ingredients ["2 tbsp fish sauce"]
 * - "### Instructions:\n\n1. Boil water.\n2. Add **salt**.\n\n### Tips:\n\n* Serve hot"
 *     → instructions ["Boil water.", "Add salt."] (Tips are ignored)
 * - "Just a paragraph" → both lists empty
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
