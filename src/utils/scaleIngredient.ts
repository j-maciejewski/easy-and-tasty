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

type MetricUnit = keyof typeof METRIC_UNITS;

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
 * Returns null when the line doesn't start with a quantity ("Salt to taste"); `unit` is only set
 * for metric units, so "1 1/2 tbsp oil" has none.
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
  quart rack rasher ring sheet slice splash sprig stalk stick strip tablespoon
  teaspoon thigh tin`.split(/\s+/),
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
const NOUN_PHRASE_END =
  /\s*(?:[,;:()–—]|\s-|\b(?:of|for|to|or|and|plus|with|in|beaten|mixed)\b|$)/i;

/** "1 green or yellow pepper" counts peppers */
const SHARED_NOUN_COLOURS =
  /^\s*(?:(?:small|medium|large)\s+)?(?:green|red|yellow|orange|white|black|brown)\s+or\s+/i;

/** "2 cod or haddock fillets" and "2 boneless, skinless chicken breasts" count the last word */
const DISTANT_CUT =
  /^(\s*(?:(?:[\p{L}-]+\s+){1,2}or\s+\p{L}+|(?:boneless|skinless|bone-in|skin-on),(?:\s+[\p{L}-]+){1,3})\s+)((?:breast|chop|cutlet|fillet|leg|steak|thigh)s?)\b/iu;

/** "2 x 400 ml tins" counts tins */
const PACK_SIZE = /^\s*[x×]\s*[\d.,]+\s*(?:g|kg|ml|cl|l)\b/i;

/** "about 2 medium", "plus 1 extra" */
const NOT_A_NOUN = /^(?:small|medium|large|extra|more)$/;

/**
 * Finds the noun whose number follows the quantity: a countable measure right
 * after the amount ("2 cups flour", "3 cloves garlic"), otherwise the last
 * word of a short name ("1 large onion, diced", "1 garlic clove").
 */
function findCountedNoun(rest: string): { start: number; word: string } | null {
  const packSize = rest.match(PACK_SIZE)?.[0].length;
  if (packSize) {
    const pack = findCountedNoun(rest.slice(packSize));
    return pack && { ...pack, start: pack.start + packSize };
  }

  const shared = rest.match(SHARED_NOUN_COLOURS)?.[0].length ?? 0;
  const phraseEnd = rest.slice(shared).search(NOUN_PHRASE_END);
  const phrase = rest.slice(0, shared + phraseEnd);
  const words = [...phrase.matchAll(/\S+/g)].filter(
    ({ index }) => index >= shared,
  );
  // "1 small bunch parsley": the measure comes after a size
  const sized = /^(?:small|medium|large|thick|thin|heaped)$/i.test(
    words[0]?.[0] ?? "",
  );
  const first = words[sized ? 1 : 0];
  if (!first) return null;

  if (INVARIANT_UNITS.test(first[0])) return null;

  const isMeasure = COUNTABLE_UNITS.has(singularize(first[0]));
  const cut = !isMeasure && rest.match(DISTANT_CUT);
  if (cut) return { start: cut[1]!.length, word: cut[2]! };

  const candidate = isMeasure
    ? first
    : words.length <= 3
      ? words.at(-1)!
      : null;
  if (
    !candidate ||
    !/^[a-z]+$/.test(candidate[0]) ||
    NOT_A_NOUN.test(candidate[0])
  ) {
    return null;
  }

  return { start: candidate.index, word: candidate[0] };
}

export const joinRange = (texts: string[]) => [...new Set(texts)].join("–");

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
    return `${joinRange(numbers)} ${unit}`;
  }

  return joinRange(values.map(formatFraction));
}

const CONTAINER =
  "(?:tins?|cans?|jars?|sachets?|packets?|packs?|packages?|cartons?|bottles?|pouch(?:es)?|tubs?|bags?|box(?:es)?)\\b";
const CONTAINER_AFTER = new RegExp(`^\\)?\\s*${CONTAINER}`, "i");
const CONTAINER_BEFORE = new RegExp(`\\b${CONTAINER}[^,;()]*\\([^()]*$`, "i");

/** One tin holds the same whatever the servings or units: "400 g tin", "1 jar (350 g)" */
export const isPackSize = (before: string, after: string) =>
  CONTAINER_AFTER.test(after) || CONTAINER_BEFORE.test(before);

const MEASURE =
  /^\s*(?:cups?|tbsps?|tbs|tsps?|tablespoons?|teaspoons?|(?:fl\.?\s?)?oz|(?:fluid\s+)?ounces?|lbs?|pounds?|pints?|quarts?)(?!\p{L})/iu;

/** "about 250 g each", "4 x 150 g", "2 (6 oz) fillets" */
const PER_ITEM_AFTER = /^[^(),;]*\b(?:each|per|apiece)\b/i;
/** "1 tsp salt per steak": more steaks already mean more salt */
const PER_ITEM_LINE = /^[^,;]*\bper\s+\p{L}/iu;
const PER_ITEM_BEFORE = /[x×]\s*$|^\s*[\d\s./⁄½⅓⅔¼¾]+\($/i;

/** Where a bare number counts something the recipe needs: "or 4 limes", "(from about 6 limes)" */
const COUNT_BEFORE =
  /(?:\(|\b(?:or|and|plus|with|from)\s+|(?:^|[(,]\s*|\bfrom\s+)about\s+|\b(?:juice|zest|peel|rind)\b[^,;()]*\bof\s+)$/i;
/** "2 cm thick", "15 minutes", and "1 halved and 1 finely chopped", which divide the count before them */
const NOT_A_COUNT =
  /^\s*(?:[x×]\s*\d+\s*(?:cm|mm|in)|(?:cm|mm|inch(?:es)?|minutes?|mins?|hours?|days?|times|portions?|servings?|people)\b|°|(?:\p{L}+ly\s+)?\p{L}+ed\s*(?:$|[,;()]|(?:and|into|for)\b))/iu;

const AMOUNT_START = new RegExp(
  `(?<![\\p{L}\\d.,/⁄–-])(?:${NUMBER_PATTERN})`,
  "gu",
);

/** Whether the amount between `before` and `after`, further on in a line, follows the servings */
function followsServings(
  before: string,
  { unit }: ParsedQuantity,
  after: string,
) {
  if (PER_ITEM_AFTER.test(after) || PER_ITEM_BEFORE.test(before)) return false;
  if (unit || MEASURE.test(after)) return !isPackSize(before, after);
  // "1 bouquet garni (2 thyme sprigs and 1 bay leaf)" says what is in one
  if (/^\s*1\s+[^()]*\((?:\d[^()]*)?$/.test(before)) return false;
  return COUNT_BEFORE.test(before) && !NOT_A_COUNT.test(after);
}

/**
 * Metric weights and volumes are rounded to kitchen precision and normalised (g ↔ kg, ml ↔ l, cl
 * and dl to ml). Pack sizes, amounts per item, lengths and times stay as written:
 * ("2 steaks (about 250 g each)", 2) → "4 steaks (about 250 g each)".
 */
export function scaleIngredient(line: string, factor: number): string {
  if (factor === 1 || !Number.isFinite(factor) || factor <= 0) return line;
  if (PER_ITEM_LINE.test(line.replace(/\([^)]*\)/g, ""))) return line;

  let result = "";
  let cursor = 0;

  for (const { index } of line.matchAll(AMOUNT_START)) {
    if (index < cursor) continue;
    const quantity = parseQuantity(line.slice(index));
    if (!quantity) continue;

    const before = line.slice(0, index);
    const end = index + quantity.end;
    if (before.trim() && !followsServings(before, quantity, line.slice(end))) {
      continue;
    }

    const text = formatQuantity(quantity, factor);
    result += line.slice(cursor, index) + text;
    cursor = end;

    if (!quantity.unit) {
      // From the rounded text, so 1.1 onions reads "1 onion"
      const shown = parseQuantity(text)!;
      const wasPlural = (quantity.max ?? quantity.min) > 1;
      const isPlural = (shown.max ?? shown.min) > 1;
      const noun = wasPlural !== isPlural && findCountedNoun(line.slice(end));
      if (noun) {
        result +=
          line.slice(end, end + noun.start) +
          (isPlural ? pluralize(noun.word) : singularize(noun.word));
        cursor = end + noun.start + noun.word.length;
      }
    }
  }

  return result + line.slice(cursor);
}
