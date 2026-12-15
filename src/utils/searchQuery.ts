export const MAX_SEARCH_LENGTH = 100;
export const MIN_SEARCH_LENGTH = 3;
/** How many results the header search shows before "See all results" */
export const SEARCH_SUGGESTIONS_LIMIT = 10;

const MAX_PREFIX_TERMS = 8;
// A one-letter prefix like "s:*" matches most of the index
const MIN_PREFIX_TERM_LENGTH = 2;

export interface ParsedSearchQuery {
  /** Cleaned input, safe for `websearch_to_tsquery` and for display */
  text: string;
  /**
   * `to_tsquery` input that matches every word as a prefix, so "chick bre"
   * finds "chicken breast" while the reader is still typing. Built only from
   * letters and digits, so it can't be a tsquery syntax error. `null` when no
   * word is long enough to search by.
   */
  prefix: string | null;
}

/**
 * Trims, collapses whitespace, drops control and invisible format characters,
 * and caps the length without splitting a character in half.
 */
export const normalizeSearchQuery = (raw: string) =>
  Array.from(
    raw
      .normalize("NFKC")
      .replace(/[\p{Cc}\p{Cf}]/gu, " ")
      .replace(/\s+/g, " ")
      .trim(),
  )
    .slice(0, MAX_SEARCH_LENGTH)
    .join("")
    .trim();

const WORD = /[\p{L}\p{N}]+/gu;

const buildPrefixQuery = (text: string) => {
  const include = new Set<string>();
  const exclude = new Set<string>();

  for (const chunk of text.split(" ")) {
    // Mirrors websearch_to_tsquery: `or` is an operator, a leading `-` negates
    if (chunk.toLowerCase() === "or") continue;
    const target = /^-[\p{L}\p{N}]/u.test(chunk) ? exclude : include;

    for (const [word] of chunk.toLowerCase().matchAll(WORD)) {
      if (target === include && word.length < MIN_PREFIX_TERM_LENGTH) continue;
      if (include.size + exclude.size >= MAX_PREFIX_TERMS) break;
      target.add(word);
    }
  }

  if (!include.size) return null;

  return [
    ...[...include].map((word) => `'${word}':*`),
    // Excluded words stay whole: "-on" shouldn't also drop "onion"
    ...[...exclude].map((word) => `!'${word}'`),
  ].join(" & ");
};

export const parseSearchQuery = (raw: string): ParsedSearchQuery => {
  const text = normalizeSearchQuery(raw);

  return { text, prefix: buildPrefixQuery(text) };
};

export const SEARCH_PATH = "/search";

/** The results page for a query; the bare search page when it's blank */
export const getSearchPath = (raw: string) => {
  const text = normalizeSearchQuery(raw);

  return text
    ? `${SEARCH_PATH}?${new URLSearchParams({ q: text })}`
    : SEARCH_PATH;
};
