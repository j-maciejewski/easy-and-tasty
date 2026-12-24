import {
  formatFraction,
  formatMetric,
  METRIC_UNITS,
  NUMBER_PATTERN,
  parseNumber,
  parseQuantity,
  RANGE_SEPARATOR_PATTERN,
  roundMetricBase,
  roundTo,
  trimNumber,
} from "./scaleIngredient";

export type Units = "metric" | "us";

type Unit = {
  /** Spoons read the same in both systems, so they are never converted */
  system: Units | "spoon";
  family: "mass" | "volume";
  /** Grams or millilitres; US volumes use the rounded 240 ml kitchen cup */
  base: number;
  aliases: string;
};

const UNITS: Unit[] = [
  ...Object.values(METRIC_UNITS).map(
    (unit): Unit => ({ ...unit, system: "metric" }),
  ),
  { system: "us", family: "mass", base: 28.35, aliases: "oz|ounces?" },
  { system: "us", family: "mass", base: 453.6, aliases: "lbs?|pounds?" },
  {
    system: "us",
    family: "volume",
    base: 30,
    aliases: "fl\\.?\\s?oz|fluid\\s+ounces?",
  },
  { system: "us", family: "volume", base: 240, aliases: "cups?" },
  { system: "us", family: "volume", base: 480, aliases: "pints?|pt" },
  { system: "us", family: "volume", base: 960, aliases: "quarts?|qt" },
  { system: "us", family: "volume", base: 3840, aliases: "gallons?|gal" },
  {
    system: "spoon",
    family: "volume",
    base: 15,
    aliases: "tbsps?|tbs|tablespoons?",
  },
  { system: "spoon", family: "volume", base: 5, aliases: "tsps?|teaspoons?" },
];

const UNIT_MATCHERS = UNITS.map(
  (unit) => [new RegExp(`^(?:${unit.aliases})$`, "i"), unit] as const,
);

const AMOUNT = new RegExp(
  `(?<![\\p{L}\\d.,/⁄-])(${NUMBER_PATTERN})(?:${RANGE_SEPARATOR_PATTERN}(${NUMBER_PATTERN}))?` +
    `(?:\\s*|-)(${UNITS.map(({ aliases }) => aliases).join("|")})(?![\\p{L}\\d])`,
  "giu",
);

/** Grams per millilitre of ingredients cooks measure both ways */
export const DENSITIES: Array<{
  name: string;
  density: number;
  pattern?: string;
}> = [
  {
    name: "Plain flour",
    density: 0.52,
    pattern:
      "(?:(?:plain|all-purpose|self-raising|self-rising|strong|white|bread|wholemeal|whole-wheat|cake) )*flour",
  },
  {
    name: "Granulated or caster sugar",
    density: 0.83,
    pattern: "(?:(?:caster|granulated|white|golden|superfine) )*sugar",
  },
  {
    name: "Brown sugar, packed",
    density: 0.89,
    pattern: "(?:(?:soft|light|dark|packed) )*(?:brown|muscovado) sugar",
  },
  {
    name: "Icing sugar",
    density: 0.5,
    pattern: "(?:icing|powdered|confectioners[’']) sugar",
  },
  {
    name: "Butter",
    density: 0.95,
    pattern: "(?:(?:cold|soft|softened|melted|salted|unsalted) )*butter",
  },
  {
    name: "Cocoa powder",
    density: 0.35,
    pattern: "(?:unsweetened )?cocoa(?: powder)?",
  },
  {
    name: "Cornflour (cornstarch)",
    density: 0.52,
    pattern: "(?:cornflour|cornstarch)",
  },
  {
    name: "Rolled oats",
    density: 0.38,
    pattern: "(?:(?:rolled|porridge) )*oats",
  },
  {
    name: "Rice, uncooked",
    density: 0.77,
    pattern: "(?:(?:white|long-grain|short-grain|basmati|jasmine|sushi) )*rice",
  },
  {
    name: "Fine salt",
    density: 1.2,
    pattern: "(?:(?:fine|sea|table) )*salt",
  },
  {
    name: "Dried yeast",
    density: 0.62,
    pattern: "(?:(?:fast-action|instant|active|dried|dry) )+yeast",
  },
  // Without a pattern: recipes keep liquids as volumes
  { name: "Honey", density: 1.42 },
  { name: "Milk", density: 1.03 },
  { name: "Vegetable oil", density: 0.92 },
  { name: "Water", density: 1 },
];

const DENSITY_MATCHERS = DENSITIES.flatMap(({ pattern, density }) =>
  pattern
    ? [
        [
          // The name must end there: not "butter beans" or "rice vinegar"
          new RegExp(
            `^\\s*(?:of )?${pattern}(?=\\s*(?:[,;()/]|$|(?:for|to|plus|or|and|at|mixed)\\b))`,
            "i",
          ),
          density,
        ] as const,
      ]
    : [],
);

const findDensity = (name: string) =>
  DENSITY_MATCHERS.find(([pattern]) => pattern.test(name))?.[1];

const CONTAINER =
  "(?:tins?|cans?|jars?|sachets?|packets?|packs?|packages?|cartons?|bottles?|pouch(?:es)?|tubs?|bags?|box(?:es)?)\\b";
const CONTAINER_AFTER = new RegExp(`^\\)?\\s*${CONTAINER}`, "i");
const CONTAINER_BEFORE = new RegExp(`\\b${CONTAINER}[^,;()]*\\([^()]*$`, "i");

/** What the shop sells doesn't change with the units: "400 g tin", "1 jar (350 g)" */
const isPackSize = (before: string, after: string) =>
  CONTAINER_AFTER.test(after) || CONTAINER_BEFORE.test(before);

/** How far a rounded amount may be off before a smaller unit is added to it */
const TOLERANCE = 0.05;
const QUARTERS = [0, 1 / 4, 1 / 2, 3 / 4, 1];
const CUP_FRACTIONS = [0, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4, 1];

const nearest = (value: number, fractions: number[]) => {
  const whole = Math.floor(value);
  return fractions
    .map((fraction) => whole + fraction)
    .reduce((best, candidate) =>
      Math.abs(candidate - value) < Math.abs(best - value) ? candidate : best,
    );
};

const isClose = (rounded: number, value: number, tolerance = TOLERANCE) =>
  Math.abs(rounded - value) <= value * tolerance;

const joinRange = (texts: string[]) => [...new Set(texts)].join("–");

const pluralUnit = (unit: string, amount: number) =>
  amount > 1 ? `${unit}s` : unit;

function formatUsMass(grams: number[]): string {
  const [first] = grams as [number];

  if (first >= 440) {
    const pounds = first / 453.6;
    const rounded = nearest(pounds, QUARTERS);
    if (grams.length === 1 && !isClose(rounded, pounds)) {
      const ounces = Math.round((pounds % 1) * 16);
      return `${Math.floor(pounds)} lb ${ounces} oz`;
    }
    return `${joinRange(grams.map((g) => formatFraction(nearest(g / 453.6, QUARTERS))))} lb`;
  }

  const numbers = grams.map((g) => {
    const ounces = g / 28.35;
    const step = ounces >= 10 ? 1 : ounces >= 8 ? 1 / 2 : 1 / 4;
    const rounded = roundTo(ounces, step);
    // Kitchen scales show decimals, which beat a fraction that is far off;
    // 30 g as 1 oz (6% off) is not
    return isClose(rounded, ounces, 0.08)
      ? formatFraction(rounded)
      : trimNumber(ounces, ounces < 1 / 2 ? 2 : 1);
  });
  return `${joinRange(numbers)} oz`;
}

function formatUsVolume(millilitres: number[]): string {
  const [first] = millilitres as [number];
  const last = millilitres.at(-1)!;
  const isRange = millilitres.length > 1;
  const inUnit = (base: number, fractions: number[]) =>
    joinRange(
      millilitres.map((ml) => formatFraction(nearest(ml / base, fractions))),
    );

  // 13.75 ml is where teaspoons would round up to 3, which is 1 tbsp
  if (first < 13.75) return `${inUnit(5, QUARTERS)} tsp`;

  if (first < 57) {
    const spoons = first / 15;
    if (!isRange && !isClose(nearest(spoons, [0, 1 / 2, 1]), spoons)) {
      const teaspoons = Math.round((spoons % 1) * 3);
      if (spoons > 1 && teaspoons > 0 && teaspoons < 3) {
        return `${Math.floor(spoons)} tbsp + ${teaspoons} tsp`;
      }
    }
    return `${inUnit(15, [0, 1 / 2, 1])} tbsp`;
  }

  if (first >= 1900) {
    return `${inUnit(960, QUARTERS)} ${pluralUnit("quart", nearest(last / 960, QUARTERS))}`;
  }

  const cups = first / 240;
  if (!isRange && !isClose(nearest(cups, CUP_FRACTIONS), cups)) {
    const below = Math.max(
      ...CUP_FRACTIONS.map((fraction) => Math.floor(cups) + fraction).filter(
        (candidate) => candidate <= cups,
      ),
    );
    const tablespoons = Math.round((cups - below) * 16);
    if (tablespoons > 0) {
      return `${formatFraction(below)} ${pluralUnit("cup", below)} + ${tablespoons} tbsp`;
    }
  }
  return `${inUnit(240, CUP_FRACTIONS)} ${pluralUnit("cup", nearest(last / 240, CUP_FRACTIONS))}`;
}

type Amount = {
  start: number;
  end: number;
  /** One value, or both ends of a range, in grams or millilitres */
  values: number[];
  unit: Unit;
};

function findAmounts(text: string): Amount[] {
  const amounts: Amount[] = [];

  for (const match of text.matchAll(AMOUNT)) {
    const min = parseNumber(match[1]!);
    const max = match[2] ? parseNumber(match[2]) : null;
    const unit = UNIT_MATCHERS.find(([pattern]) =>
      pattern.test(match[3]!),
    )?.[1];
    if (!min || !unit || (match[2] && (max === null || max <= min))) continue;

    const amount: Amount = {
      start: match.index,
      end: match.index + match[0].length,
      values: (max === null ? [min] : [min, max]).map((v) => v * unit.base),
      unit,
    };

    // "1 lb 2 oz" is one amount
    const previous = amounts.at(-1);
    if (
      previous?.unit.base === 453.6 &&
      unit.base === 28.35 &&
      previous.values.length === 1 &&
      amount.values.length === 1 &&
      /^\s+(?:and\s+)?$/.test(text.slice(previous.end, amount.start))
    ) {
      previous.values[0]! += amount.values[0]!;
      previous.end = amount.end;
      continue;
    }

    amounts.push(amount);
  }

  return amounts;
}

/** Below this, weights of ingredients with a known density become spoons */
const SPOONABLE_GRAMS = 30;

/** The amount in the other system, or null when it is best left as written */
function formatAmount(
  { values, unit }: Amount,
  units: Units,
  name: string,
): string | null {
  const density = findDensity(name);

  if (units === "metric") {
    const family = density ? "mass" : unit.family;
    const inFamily =
      unit.family === family ? values : values.map((ml) => ml * density!);
    const { numbers, unit: metricUnit } = formatMetric(
      inFamily,
      family,
      family === "mass" ? "g" : "ml",
    );
    return `${joinRange(numbers)} ${metricUnit}`;
  }

  if (unit.family === "volume") return formatUsVolume(values);
  if (values[0]! < 1) return null;
  if (density && values.at(-1)! < SPOONABLE_GRAMS) {
    return formatUsVolume(values.map((grams) => grams / density));
  }
  return formatUsMass(values);
}

/**
 * Rewrites every amount in an ingredient line in the chosen units:
 *
 * - "500 g beef mince" → "1 lb 2 oz beef mince"
 * - "2 tbsp (30 ml) olive oil" → "2 tbsp olive oil": of two equivalents, the
 *   one that already fits is kept and nothing is converted
 * - "1 cup flour" → "125 g flour", as flour's density is known; other volumes
 *   stay volumes
 *
 * Spoons, counts, lengths, pack sizes ("400 g tin") and anything not
 * recognised come back as written. Scale first, then convert.
 */
export function convertIngredient(text: string, units: Units): string {
  const amounts = findAmounts(text);
  const fits = ({ unit }: Amount) =>
    unit.system === "spoon" || unit.system === units;
  let result = "";
  let cursor = 0;

  for (let index = 0; index < amounts.length; index++) {
    const amount = amounts[index]!;
    const next = amounts[index + 1];
    const after = text.slice(amount.end);

    if (next && fits(amount) !== fits(next)) {
      const opener = text
        .slice(amount.end, next.start)
        .match(/^\s*(?:(\()(?:about\s+|approx\.?\s+)?|\/\s*)$/i);
      const closer = opener?.[1]
        ? text.slice(next.end).match(/^\s*\)/)?.[0]
        : "";
      if (opener && closer !== undefined) {
        const kept = fits(amount) ? amount : next;
        result +=
          text.slice(cursor, amount.start) + text.slice(kept.start, kept.end);
        cursor = next.end + closer.length;
        index++;
        continue;
      }
    }

    if (fits(amount) || isPackSize(text.slice(0, amount.start), after)) {
      continue;
    }
    const converted = formatAmount(amount, units, after);
    if (converted === null) continue;
    result += text.slice(cursor, amount.start) + converted;
    cursor = amount.end;
  }

  return convertTemperatures(result + text.slice(cursor), units);
}

const N = `(?:${NUMBER_PATTERN})`;
const LEADING_US_AMOUNT = new RegExp(
  `^\\s*${N}(?:–${N})? (?:(?:oz|lb|cups?|quarts?)(?: (?:\\+ )?${N} (?:oz|tbsp))?|tbsp \\+ ${N} tsp)(?!\\p{L})`,
  "u",
);

/** Index just past the amount a line starts with, or 0 */
export const leadingAmountEnd = (text: string) =>
  text.match(LEADING_US_AMOUNT)?.[0].length ?? parseQuantity(text)?.end ?? 0;

const DEGREES = "(?:\\s?(?:[°º]\\s?|degrees\\s))?(C|F)(?:elsius|ahrenheit)?";
const TEMPERATURE_VALUE = `([-−]?\\d+(?:\\.\\d+)?)(?:(?:${DEGREES})?${RANGE_SEPARATOR_PATTERN}(\\d+(?:\\.\\d+)?))?${DEGREES}`;
const TEMPERATURE = new RegExp(
  `(?<![\\p{L}\\d.,–-])${TEMPERATURE_VALUE}(?!\\p{L})`,
  "giu",
);

const OVEN_BEFORE =
  /\b(?:oven|grill|broiler|bak(?:e|ed|ing)|roast(?:ed|ing)?|(?:pre|re)heat(?:ed|ing)?|air-fry)\b[^.]*$/i;
const OVEN_AFTER = /^\s*(?:\(\s*\d+\s?°?\s?[CF]\s+fan\b|fan\b|oven\b)/i;

/** What an oven dial shows: 180°C is 350°F, not 356°F */
const toOvenSetting = (value: number, from: Units) =>
  from === "metric"
    ? roundTo(value * 1.8 + 32, 25)
    : roundTo((value - 32) / 1.8, 10);

const DIFFERENCE_BEFORE = /\bby\s+(?:about\s+|around\s+|another\s+)?$/i;

export type FoundTemperature = {
  start: number;
  end: number;
} & Record<Units, string>;

/**
 * Finds the temperatures in a text and how each reads in both systems.
 *
 * Oven settings are rounded to what a dial shows (180°C is 350°F). Anything
 * else is for a thermometer, so meat and liquids up to boiling stay exact.
 * "Lower the oven by 20°C" is a difference: 36°F, not 68°F.
 */
export function findTemperatures(text: string): FoundTemperature[] {
  const found: Array<FoundTemperature & { from: Units }> = [];

  for (const match of text.matchAll(TEMPERATURE)) {
    const [written, min, minScale, max, scale] = match as string[] & {
      index: number;
    };
    // "175°F–180°C" isn't a range in one scale
    if (minScale && minScale.toUpperCase() !== scale!.toUpperCase()) continue;

    const start = match.index;
    const end = start + written!.length;
    const from: Units = scale!.toUpperCase() === "C" ? "metric" : "us";
    const before = text.slice(0, start);
    const isDifference = DIFFERENCE_BEFORE.test(before);
    const values = [min, max]
      .filter((value) => value !== undefined)
      .map((value) => Number(value.replace("−", "-")));

    const convert = (value: number) => {
      if (isDifference) {
        return Math.round(from === "metric" ? value * 1.8 : value / 1.8);
      }
      const celsius = from === "metric" ? value : (value - 32) / 1.8;
      const converted = from === "metric" ? value * 1.8 + 32 : celsius;
      if (celsius < 100 && !OVEN_AFTER.test(text.slice(end))) {
        return Math.round(converted);
      }
      if (OVEN_AFTER.test(text.slice(end)) || OVEN_BEFORE.test(before)) {
        return toOvenSetting(value, from);
      }
      return celsius === 100 ? converted : roundTo(converted, 5);
    };
    const converted = `${joinRange(values.map((value) => String(convert(value))))}°${from === "metric" ? "F" : "C"}`;

    // "180°C (350°F)" already says both, so neither is converted
    const previous = found.at(-1);
    if (previous && previous.from !== from) {
      const between = text.slice(previous.end, start);
      const closer = between.includes("(")
        ? text.slice(end).match(/^\s*\)/)?.[0]
        : "";
      if (/^\s*[(/]\s*$/.test(between) && closer !== undefined) {
        previous[from] = written!;
        previous.end = end + closer.length;
        continue;
      }
    }

    found.push({
      start,
      end,
      from,
      metric: from === "metric" ? written! : converted,
      us: from === "us" ? written! : converted,
    });
  }

  return found;
}

/** Rewrites every temperature in a text in the chosen units */
export function convertTemperatures(text: string, units: Units): string {
  let result = "";
  let cursor = 0;
  for (const temperature of findTemperatures(text)) {
    result += text.slice(cursor, temperature.start) + temperature[units];
    cursor = temperature.end;
  }
  return result + text.slice(cursor);
}

/**
 * One amount in another kitchen unit, for the conversions page: (1, "cup", "g",
 * 0.52) → "125 g". The density is only used between volumes and weights.
 */
export function convertMeasure(
  amount: number,
  from: string,
  to: string,
  density: number,
): string {
  const [source, target] = [from, to].map(
    (name) => UNIT_MATCHERS.find(([pattern]) => pattern.test(name))![1],
  ) as [Unit, Unit];
  const isEstimate = source.family !== target.family;
  const base =
    amount *
    source.base *
    (isEstimate ? (source.family === "volume" ? density : 1 / density) : 1);

  if (target.system === "metric") {
    // Exact factors keep their grams (1 lb is 454 g); densities aren't that precise
    const rounded =
      isEstimate || base < 100 ? roundMetricBase(base) : Math.round(base);
    return `${trimNumber(rounded / target.base, 4)} ${to}`;
  }

  const value = base / target.base;
  const fraction = nearest(value, CUP_FRACTIONS);
  const isFraction =
    target.family === "volume" && value < 10 && isClose(fraction, value);
  const text = isFraction
    ? formatFraction(fraction)
    : trimNumber(value, value < 1 ? 2 : 1);
  return `${text} ${to === "cup" ? pluralUnit(to, isFraction ? fraction : value) : to}`;
}

const GAS_MARKS: Array<[mark: number, fahrenheit: number]> = [
  [1 / 4, 225],
  [1 / 2, 250],
  [1, 275],
  [2, 300],
  [3, 325],
  [4, 350],
  [5, 375],
  [6, 400],
  [7, 425],
  [8, 450],
  [9, 475],
];

export type OvenScale = "°C" | "°C fan" | "°F" | "gas mark";

/** An oven setting on another dial, or null when there is no such gas mark */
export function convertOven(
  value: number,
  from: OvenScale,
  to: OvenScale,
): number | null {
  const isCelsius = from === "°C" || from === "°C fan";
  const conventional = from === "°C fan" ? value + 20 : value;
  const fahrenheit = isCelsius
    ? toOvenSetting(conventional, "metric")
    : from === "°F"
      ? value
      : GAS_MARKS.find(([mark]) => mark === value)?.[1];
  if (fahrenheit === undefined) return null;

  if (to === "°F") return fahrenheit;
  if (to === "gas mark") {
    return (
      GAS_MARKS.find(([, f]) => f === roundTo(fahrenheit, 25))?.[0] ?? null
    );
  }
  const celsius = isCelsius ? conventional : toOvenSetting(fahrenheit, "us");
  return to === "°C fan" ? celsius - 20 : celsius;
}
