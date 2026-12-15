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
  // A comma followed by exactly three digits is a thousands separator
  "\\d+(?:,\\d{3}(?!\\d))+(?:\\.\\d+)?",
  "\\d+(?:[.,]\\d+)?",
  VULGAR,
].join("|");

export const RANGE_SEPARATOR_PATTERN = "\\s*(?:-|–|—|to)\\s*";

/** Parses one amount matched by {@link NUMBER_PATTERN}. */
export function parseNumber(text: string): number | null {
  const value = text.trim();

  const mixed = value.match(/^(\d+)\s+(\d+)\s*[/⁄]\s*(\d+)$/);
  if (mixed) {
    const denominator = Number(mixed[3]);
    if (!denominator) return null;
    return Number(mixed[1]) + Number(mixed[2]) / denominator;
  }

  const fraction = value.match(/^(\d+)\s*[/⁄]\s*(\d+)$/);
  if (fraction) {
    const denominator = Number(fraction[2]);
    if (!denominator) return null;
    return Number(fraction[1]) / denominator;
  }

  const withVulgar = value.match(new RegExp(`^(\\d*)\\s*(${VULGAR})$`));
  if (withVulgar) {
    return Number(withVulgar[1] || 0) + (VULGAR_FRACTIONS[withVulgar[2]!] ?? 0);
  }

  if (/^\d+(?:,\d{3})+(?:\.\d+)?$/.test(value)) {
    return Number(value.replaceAll(",", ""));
  }

  if (/^\d+(?:[.,]\d+)?$/.test(value)) {
    return Number(value.replace(",", "."));
  }

  return null;
}

type MetricUnit = "mg" | "g" | "kg" | "ml" | "cl" | "dl" | "l";

/** Grams or millilitres per unit */
const METRIC_UNITS: Record<
  MetricUnit,
  { family: "mass" | "volume"; base: number }
> = {
  mg: { family: "mass", base: 0.001 },
  g: { family: "mass", base: 1 },
  kg: { family: "mass", base: 1000 },
  ml: { family: "volume", base: 1 },
  cl: { family: "volume", base: 10 },
  dl: { family: "volume", base: 100 },
  l: { family: "volume", base: 1000 },
};

const METRIC_UNIT_ALIASES: Array<[RegExp, MetricUnit]> = [
  [/^(?:mg|milligram(?:me)?s?)$/i, "mg"],
  [/^(?:g|gr|grams?|grammes?)$/i, "g"],
  [/^(?:kg|kilos?|kilogram(?:me)?s?)$/i, "kg"],
  [/^(?:ml|millilit(?:re|er)s?)$/i, "ml"],
  [/^(?:cl|centilit(?:re|er)s?)$/i, "cl"],
  [/^(?:dl|decilit(?:re|er)s?)$/i, "dl"],
  [/^(?:l|lit(?:re|er)s?)$/i, "l"],
];

const METRIC_UNIT_PATTERN =
  "mg|milligram(?:me)?s?|g|gr|grams?|grammes?|kg|kilos?|kilogram(?:me)?s?|ml|millilit(?:re|er)s?|cl|centilit(?:re|er)s?|dl|decilit(?:re|er)s?|l|lit(?:re|er)s?";

const LEADING_QUANTITY = new RegExp(
  `^\\s*(${NUMBER_PATTERN})(?:(${RANGE_SEPARATOR_PATTERN})(${NUMBER_PATTERN}))?` +
    `(?:\\s*(${METRIC_UNIT_PATTERN})(?![\\p{L}\\d]))?`,
  "iu",
);

export type ParsedQuantity = {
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

const roundTo = (value: number, step: number) =>
  Math.round(value / step) * step;

const trimNumber = (value: number, decimals: number) =>
  String(Number(value.toFixed(decimals)));

/** Rounds grams or millilitres to a precision that makes sense in a kitchen */
function roundMetricBase(value: number) {
  if (value < 1) return Math.max(roundTo(value, 0.1), 0.1);
  if (value < 10) return roundTo(value, 0.5);
  if (value < 100) return Math.round(value);
  if (value < 1000) return roundTo(value, 5);
  if (value < 10000) return roundTo(value, 50);
  return roundTo(value, 100);
}

function formatMetric(
  values: number[],
  family: "mass" | "volume",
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

  if (largest >= 1000) {
    return {
      numbers: values.map((value) =>
        trimNumber(roundMetricBase(value) / 1000, 2),
      ),
      unit: large,
    };
  }

  return {
    numbers: values.map((value) => trimNumber(roundMetricBase(value), 1)),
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
const INVARIANT_UNITS = /^(?:tbsp|tbs|tsp|tbl|pkg|x|×|cm|mm)$/i;

/** Countable measures that are the noun to inflect: "1 cup flour" */
const COUNTABLE_UNITS = new Set([
  "bag",
  "bottle",
  "breast",
  "bulb",
  "bunch",
  "can",
  "clove",
  "cube",
  "cup",
  "dash",
  "drop",
  "fillet",
  "glass",
  "handful",
  "head",
  "jar",
  "knob",
  "leaf",
  "packet",
  "piece",
  "pinch",
  "rasher",
  "sheet",
  "slice",
  "splash",
  "sprig",
  "stalk",
  "stick",
  "tablespoon",
  "teaspoon",
  "thigh",
  "tin",
]);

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
  const first = words[0];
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

/**
 * Scales the quantity at the start of an ingredient line.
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
 */
export function scaleIngredient(line: string, factor: number): string {
  if (factor === 1 || !Number.isFinite(factor) || factor <= 0) return line;

  const quantity = parseQuantity(line);
  if (!quantity) return line;

  const leading = line.match(/^\s*/)![0];
  const values = [quantity.min, quantity.max]
    .filter((value) => value !== null)
    .map((value) => value * factor);
  let rest = line.slice(quantity.end);

  if (quantity.unit) {
    const { family, base } = METRIC_UNITS[quantity.unit];
    const formatted = formatMetric(
      values.map((value) => value * base),
      family,
      quantity.unit,
    );
    const numbers = [...new Set(formatted.numbers)];
    return `${leading}${numbers.join(RANGE_DASH)} ${formatted.unit}${rest}`;
  }

  const numbers = [...new Set(values.map(formatFraction))];
  const wasPlural = (quantity.max ?? quantity.min) > 1;
  const isPlural = values.at(-1)! > 1;
  if (wasPlural !== isPlural) rest = inflect(rest, isPlural);

  return `${leading}${numbers.join(RANGE_DASH)}${rest}`;
}
