const VULGAR_FRACTIONS: Record<string, number> = {
  "½": 1 / 2,
  "⅓": 1 / 3,
  "⅔": 2 / 3,
  "¼": 1 / 4,
  "¾": 3 / 4,
  "⅕": 1 / 5,
  "⅖": 2 / 5,
  "⅗": 3 / 5,
  "⅘": 4 / 5,
  "⅙": 1 / 6,
  "⅚": 5 / 6,
  "⅛": 1 / 8,
  "⅜": 3 / 8,
  "⅝": 5 / 8,
  "⅞": 7 / 8,
};

const VULGAR = `[${Object.keys(VULGAR_FRACTIONS).join("")}]`;
const SLASH = "[/⁄]";

/**
 * One amount: `1 1/2`, `1/2`, `1½`, `1 ½`, `1.5`, `1,5` or `½`. Alternatives
 * are ordered longest first so `1 1/2` isn't read as `1`.
 */
export const NUMBER_PATTERN = [
  `\\d+\\s+\\d+\\s*${SLASH}\\s*\\d+`,
  `\\d+\\s*${SLASH}\\s*\\d+`,
  `\\d+\\s*${VULGAR}`,
  // A comma followed by exactly three digits is a thousands separator,
  // unless the number starts with 0 ("0,250" is a decimal comma)
  "[1-9]\\d*(?:,\\d{3}(?!\\d))+(?:\\.\\d+)?",
  "\\d+(?:[.,]\\d+)?",
  VULGAR,
].join("|");

export const RANGE_SEPARATOR_PATTERN = "\\s*(?:-|–|—|to)\\s*";

/** Parses one amount matched by {@link NUMBER_PATTERN}. */
export function parseNumber(text: string): number | null {
  const value = text.trim();

  const fraction = value.match(/^(?:(\d+)\s+)?(\d+)\s*[/⁄]\s*(\d+)$/);
  if (fraction) {
    const denominator = Number(fraction[3]);
    if (!denominator) return null;
    return Number(fraction[1] ?? 0) + Number(fraction[2]) / denominator;
  }

  const withVulgar = value.match(new RegExp(`^(\\d*)\\s*(${VULGAR})$`));
  if (withVulgar) {
    return Number(withVulgar[1] || 0) + (VULGAR_FRACTIONS[withVulgar[2]!] ?? 0);
  }

  if (/^[1-9]\d*(?:,\d{3})+(?:\.\d+)?$/.test(value)) {
    return Number(value.replaceAll(",", ""));
  }

  if (/^\d+(?:[.,]\d+)?$/.test(value)) {
    return Number(value.replace(",", "."));
  }

  return null;
}

/** Grams or millilitres per unit, and the spellings that name it */
export const METRIC_UNITS = {
  mg: { family: "mass", base: 0.001, aliases: "mg|milligram(?:me)?s?" },
  g: { family: "mass", base: 1, aliases: "g|gr|grams?|grammes?" },
  kg: { family: "mass", base: 1000, aliases: "kg|kilos?|kilogram(?:me)?s?" },
  ml: { family: "volume", base: 1, aliases: "ml|millilit(?:re|er)s?" },
  cl: { family: "volume", base: 10, aliases: "cl|centilit(?:re|er)s?" },
  dl: { family: "volume", base: 100, aliases: "dl|decilit(?:re|er)s?" },
  l: { family: "volume", base: 1000, aliases: "l|lit(?:re|er)s?" },
} as const;

export type MetricUnit = keyof typeof METRIC_UNITS;

const METRIC_UNIT_ALIASES = Object.entries(METRIC_UNITS).map(
  ([unit, { aliases }]) =>
    [new RegExp(`^(?:${aliases})$`, "i"), unit as MetricUnit] as const,
);

const METRIC_UNIT_PATTERN = Object.values(METRIC_UNITS)
  .map(({ aliases }) => aliases)
  .join("|");

const LEADING_QUANTITY = new RegExp(
  `^\\s*(${NUMBER_PATTERN})(?:(${RANGE_SEPARATOR_PATTERN})(${NUMBER_PATTERN}))?` +
    `(?:\\s*(${METRIC_UNIT_PATTERN})(?![\\p{L}\\d]))?` +
    // Not "2% milk" or "1-inch piece"; a digit means backtracking cut "12" short
    "(?![%\\d]|-\\p{L})",
  "iu",
);

type ParsedQuantity = {
  min: number;
  /** Upper bound of a range such as `2-3` */
  max: number | null;
  unit: MetricUnit | null;
  /** Index in the line just past the quantity and its metric unit */
  end: number;
};

/**
 * Reads the quantity at the start of an ingredient line, with its unit when
 * the unit is metric. Returns null when the line doesn't start with one.
 *
 * - "200 g spaghetti" → { min: 200, max: null, unit: "g" }
 * - "1 1/2 tbsp oil" → { min: 1.5, max: null, unit: null }
 * - "2-3 cloves garlic" → { min: 2, max: 3, unit: null }
 * - "Salt to taste" → null
 */
export function parseQuantity(line: string): ParsedQuantity | null {
  const match = line.match(LEADING_QUANTITY);
  if (!match) return null;

  const min = parseNumber(match[1]!);
  const max = match[3] ? parseNumber(match[3]) : null;
  if (min === null || (match[3] && max === null)) return null;

  // "2 to" without a second number would have failed to match the range, but
  // "1-2-3" style text or a reversed range isn't a quantity worth scaling
  if (max !== null && max <= min) return null;

  const unitText = match[4];
  const unit = unitText
    ? (METRIC_UNIT_ALIASES.find(([pattern]) => pattern.test(unitText))?.[1] ??
      null)
    : null;

  return { min, max, unit, end: match[0].length };
}

export const roundTo = (value: number, step: number) =>
  Math.round(value / step) * step;

export const trimNumber = (value: number, decimals: number) =>
  String(Number(value.toFixed(decimals)));

/** Rounds grams or millilitres to a precision that makes sense in a kitchen */
export function roundMetricBase(value: number) {
  if (value < 1) return Math.max(roundTo(value, 0.1), 0.1);
  if (value < 10) return roundTo(value, 0.5);
  if (value < 100) return Math.round(value);
  if (value < 1000) return roundTo(value, 5);
  if (value < 10000) return roundTo(value, 50);
  return roundTo(value, 100);
}

export function formatMetric(
  values: number[],
  family: (typeof METRIC_UNITS)[MetricUnit]["family"],
  originalUnit: MetricUnit,
) {
  const largest = Math.max(...values);
  const [small, large] = family === "mass" ? ["g", "kg"] : ["ml", "l"];

  // Milligrams only when the recipe already used them and it stays below 1 g
  if (originalUnit === "mg" && largest < 1) {
    return {
      numbers: values.map((value) => trimNumber(roundTo(value * 1000, 1), 0)),
      unit: "mg",
    };
  }

  // Rounded first, so 999 g (which rounds to 1000) is shown as 1 kg
  const rounded = values.map(roundMetricBase);

  if (Math.max(...rounded) >= 1000) {
    return {
      numbers: rounded.map((value) => trimNumber(value / 1000, 2)),
      unit: large,
    };
  }

  return {
    numbers: rounded.map((value) => trimNumber(value, 1)),
    unit: small,
  };
}

const KITCHEN_FRACTIONS: Array<[number, string]> = [
  [0, ""],
  [1 / 8, "⅛"],
  [1 / 4, "¼"],
  [1 / 3, "⅓"],
  [1 / 2, "½"],
  [2 / 3, "⅔"],
  [3 / 4, "¾"],
  [1, ""],
];

/**
 * Formats counts and spoon or cup measures with the fractions a cook would
 * use: 1.5 → "1½", 0.3 → "⅓", 12.4 → "12". Eighths only below a quarter.
 */
export function formatFraction(value: number): string {
  if (value >= 10) return String(Math.round(value));

  let whole = Math.floor(value);
  const remainder = value - whole;
  const candidates = KITCHEN_FRACTIONS.filter(
    ([fraction]) => fraction !== 1 / 8 || value < 1 / 4,
  );
  const [fraction, glyph] = candidates.reduce((best, candidate) =>
    Math.abs(candidate[0] - remainder) < Math.abs(best[0] - remainder)
      ? candidate
      : best,
  );

  if (fraction === 1) whole += 1;
  // Never round a real amount away to nothing
  if (whole === 0 && !glyph) return "⅛";

  return whole === 0 ? glyph : `${whole}${glyph}`;
}

/** Abbreviations that read the same in the singular and the plural */
const INVARIANT_UNITS =
  /^(?:tbsp|tbs|tsp|tbl|pkg|x|×|cm|mm|lbs?|oz|pt|qt|gal)$/i;

/** Countable measures that are the noun to inflect: "1 cup flour" */
const COUNTABLE_UNITS = new Set(
  `bag bottle breast bulb bunch can clove cube cup dash drop fillet gallon
  glass handful head jar knob leaf ounce pack packet piece pinch pint pound
  quart rasher sheet slice splash sprig stalk stick tablespoon teaspoon thigh
  tin`.split(/\s+/),
);

const IRREGULAR_PLURALS: Record<string, string> = {
  half: "halves",
  knife: "knives",
  leaf: "leaves",
  loaf: "loaves",
  potato: "potatoes",
  tomato: "tomatoes",
  mango: "mangoes",
  chilli: "chillies",
};

const IRREGULAR_SINGULARS = Object.fromEntries(
  Object.entries(IRREGULAR_PLURALS).map(([singular, plural]) => [
    plural,
    singular,
  ]),
);

export function pluralize(word: string): string {
  if (IRREGULAR_PLURALS[word]) return IRREGULAR_PLURALS[word];
  if (/(?:ss|x|z|ch|sh)$/.test(word)) return `${word}es`;
  // Most words already ending in s are plural or uncountable ("asparagus")
  if (word.endsWith("s")) return word;
  if (/[^aeiou]y$/.test(word)) return `${word.slice(0, -1)}ies`;
  return `${word}s`;
}

export function singularize(word: string): string {
  if (IRREGULAR_SINGULARS[word]) return IRREGULAR_SINGULARS[word];
  if (/[^aeiou]ies$/.test(word)) return `${word.slice(0, -3)}y`;
  if (/(?:ss|x|z|ch|sh)es$/.test(word)) return word.slice(0, -2);
  if (word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

const SHARED_NOUN =
  /(?<!\bwater)(\s+(?:or|and)\s+(?:\p{L}+ )+(stock|broth|vinegar|paste|powder|juice|tortillas?)\b)/giu;

/** "lamb or chicken stock" is two stocks, not lamb: "lamb stock or chicken stock" */
export const repeatSharedNoun = (line: string) =>
  line.replace(SHARED_NOUN, " $2$1");

/** Words between the quantity and the end of the ingredient's name */
const NOUN_PHRASE_END = /\s*(?:[,;:(\-–—]|\b(?:of|for|to|or|and)\b|$)/i;

/**
 * Finds the noun whose number follows the quantity: a countable measure right
 * after the amount ("2 cups flour", "3 cloves garlic"), otherwise the last
 * word of a short name ("1 large onion, diced", "1 garlic clove").
 */
function findCountedNoun(rest: string): { start: number; word: string } | null {
  const phraseEnd = rest.search(NOUN_PHRASE_END);
  const phrase = rest.slice(0, phraseEnd === -1 ? undefined : phraseEnd);
  const words = [...phrase.matchAll(/\S+/g)];
  // "1 small bunch parsley": the measure comes after a size
  const sized = /^(?:small|medium|large)$/i.test(words[0]?.[0] ?? "");
  const first = words[sized ? 1 : 0];
  if (!first) return null;

  if (INVARIANT_UNITS.test(first[0])) return null;

  const candidate = COUNTABLE_UNITS.has(singularize(first[0]))
    ? first
    : words.length <= 3
      ? words.at(-1)!
      : null;
  if (!candidate || !/^[a-z]+$/.test(candidate[0])) return null;

  return { start: candidate.index, word: candidate[0] };
}

function inflect(rest: string, plural: boolean): string {
  const noun = findCountedNoun(rest);
  if (!noun) return rest;

  const word = plural ? pluralize(noun.word) : singularize(noun.word);
  return (
    rest.slice(0, noun.start) + word + rest.slice(noun.start + noun.word.length)
  );
}

const RANGE_DASH = "–";

/** Scaled text of a parsed quantity */
function formatQuantity(quantity: ParsedQuantity, factor: number): string {
  const values = [quantity.min, quantity.max]
    .filter((value) => value !== null)
    .map((value) => value * factor);

  if (quantity.unit) {
    const { family, base } = METRIC_UNITS[quantity.unit];
    const { numbers, unit } = formatMetric(
      values.map((value) => value * base),
      family,
      quantity.unit,
    );
    return `${[...new Set(numbers)].join(RANGE_DASH)} ${unit}`;
  }

  return [...new Set(values.map(formatFraction))].join(RANGE_DASH);
}

/** Units whose amount follows the recipe's servings, unlike "1 can (400 g)" */
const MEASURE_WORD =
  /^(?:cups?|tbsp|tsp|tbs|tablespoons?|teaspoons?|oz|ounces?|lbs?|pounds?)$/i;

/**
 * Scales the equivalent amount after the leading unit: "(240 ml)" in
 * "1 cup (240 ml) milk" or "/ 9 oz" in "250 g / 9 oz flour". Left alone when
 * the leading unit isn't a measure, as the amount may then be per item.
 *
 * shortcut: the secondary's unit word isn't inflected ("(1 cups)"), when that shows up
 */
function scaleSecondary(rest: string, hasMetricUnit: boolean, factor: number) {
  const opener = rest.match(/^(\s*\p{L}*)(\s*[(/]\s*)/u);
  if (!opener) return rest;

  const word = opener[1]!.trim();
  if (word ? !MEASURE_WORD.test(word) : !hasMetricUnit) return rest;

  const tail = rest.slice(opener[0].length);
  const secondary = parseQuantity(tail);
  if (!secondary) return rest;

  return (
    opener[0] + formatQuantity(secondary, factor) + tail.slice(secondary.end)
  );
}

/**
 * Scales the quantity at the start of an ingredient line, and the equivalent
 * amount after its unit when there is one.
 *
 * Metric weights and volumes are rounded to kitchen precision and normalised
 * (g ↔ kg, ml ↔ l, cl and dl to ml); counts and spoon or cup measures use
 * fractions, and the noun they count follows the new number. Lines without a
 * leading quantity, and any factor of 1, come back unchanged.
 *
 * - ("200 g spaghetti", 2.5) → "500 g spaghetti"
 * - ("600 g flour", 2) → "1.2 kg flour"
 * - ("1 1/2 tbsp oil", 2) → "3 tbsp oil"
 * - ("1 onion, diced", 2) → "2 onions, diced"
 * - ("2-3 cloves garlic", 2) → "4–6 cloves garlic"
 * - ("1 cup (240 ml) milk", 2) → "2 cups (480 ml) milk"
 */
export function scaleIngredient(line: string, factor: number): string {
  if (factor === 1 || !Number.isFinite(factor) || factor <= 0) return line;

  const quantity = parseQuantity(line);
  if (!quantity) return line;

  const leading = line.match(/^\s*/)![0];
  const text = formatQuantity(quantity, factor);
  let rest = scaleSecondary(
    line.slice(quantity.end),
    quantity.unit !== null,
    factor,
  );

  if (!quantity.unit) {
    // From the rounded text, so 1.1 onions reads "1 onion"
    const shown = parseQuantity(text)!;
    const wasPlural = (quantity.max ?? quantity.min) > 1;
    const isPlural = (shown.max ?? shown.min) > 1;
    if (wasPlural !== isPlural) rest = inflect(rest, isPlural);
  }

  return `${leading}${text}${rest}`;
}
