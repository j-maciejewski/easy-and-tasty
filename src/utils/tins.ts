import {
  NUMBER_PATTERN,
  parseNumber,
  roundTo,
  trimNumber,
} from "./scaleIngredient";

export type TinShape = "round" | "square" | "rectangular";

type Tin = {
  shape: TinShape;
  /** The diameter or the side, or the shorter side of a rectangle */
  width: number;
  /** Only read for rectangles */
  length: number;
};

const CM_PER_INCH = 2.54;
/** Centimetres a tin's side may have; anything else is a typo or not a tin */
const MIN_SIZE = 5;
const MAX_SIZE = 60;

const isTinSize = (centimetres: number) =>
  centimetres >= MIN_SIZE && centimetres <= MAX_SIZE;

const getArea = ({ shape, width, length }: Tin) => {
  if (shape === "round") return (Math.PI / 4) * width ** 2;
  return width * (shape === "square" ? width : length);
};

/**
 * What to multiply the ingredients by to fill `own` as deep as `recipe`. Both
 * tins are in the same unit, whichever it is.
 */
export function getTinFactor(recipe: Tin, own: Tin): number {
  const factor = getArea(own) / getArea(recipe);
  // Finer steps for small factors, where 0.05 would be far off
  const step = factor < 0.25 ? 0.01 : 0.05;
  return Number(trimNumber(roundTo(factor, step), 2));
}

/** Tins are sold in whole centimetres and half inches: 20 cm is an 8 inch tin */
export const convertTinSize = (size: number, to: "cm" | "in") =>
  to === "cm"
    ? Math.round(size * CM_PER_INCH)
    : roundTo(size / CM_PER_INCH, 0.5);

/** A tin in centimetres as a URL parameter: "round-20", "rectangular-23x33" */
export const formatTinParam = ({ shape, width, length }: Tin) =>
  `${shape}-${width}${shape === "rectangular" ? `x${length}` : ""}`;

export function parseTinParam(param: string | null): Tin | null {
  const match = param?.match(
    /^(?:(round|square)-(\d+(?:\.\d+)?)|rectangular-(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?))$/,
  );
  if (!match) return null;

  const shape = (match[1] as TinShape | undefined) ?? "rectangular";
  const width = Number(match[2] ?? match[3]);
  const length = Number(match[4] ?? width);
  return isTinSize(width) && isTinSize(length)
    ? { shape, width, length }
    : null;
}

const N = `(?:${NUMBER_PATTERN})`;
const UNIT = `(?:(?:cm|centimet(?:re|er)s?|inch(?:es)?|in)(?!\\p{L})|["″”])`;
const SIDES = `${N}(?:[\\s-]*${UNIT})?(?:\\s*(?:x|×|by)\\s*${N}){0,2}[\\s-]*${UNIT}`;
// Not the end of a range ("20–23 cm"), nor a depth ("8 cm deep")
const SIZE = `(?<![\\d.,/]|\\d\\s*(?:[-–—]|to)\\s*)${SIDES}(?!\\s*(?:deep|thick|high|tall|apart)\\b)`;
const EQUIVALENT = `(?:\\s*(?:\\(\\s*(?:about\\s+)?${SIDES}\\s*\\)|/\\s*${SIDES}))?`;

// Only these may stand between a size and its tin, so loaf, bundt, muffin and
// roasting tins and frying pans, where the area says little, never match
const DESCRIPTION =
  "(?:round|square|rectangular|oblong|oval|deep|shallow|loose-(?:bottomed|based)|springform|fluted|metal|ceramic|glass|enamel|non-?stick|cake|tart|flan|quiche|pie|sandwich|baking|brownie|traybake|ovenproof|oven|gratin|lasagn[ae]|casserole|serving)[\\s,]+";
const TIN = "(?:tins?|pans?|dish(?:es)?|springforms?)\\b";

const MENTION = new RegExp(
  [
    `(?<size>${SIZE})${EQUIVALENT}[\\s-]+(?<name>(?:${DESCRIPTION})*${TIN})`,
    `(?<nameBefore>\\b(?:${DESCRIPTION})+${TIN})[\\s,(]*(?:(?:about|approx\\.?|approximately|roughly|around|measuring)\\s+)?(?<sizeAfter>${SIZE})(?<shapeAfter>\\s+(?:round|square|oblong|oval)\\b)?`,
  ].join("|"),
  "giu",
);
const ALTERNATIVE_SIZE = new RegExp(
  `^[^.;]*\\bor\\s+(?:an?\\s+)?(?:about\\s+)?${SIDES}`,
  "iu",
);
const NUMBERS = new RegExp(N, "gu");

/** Sections whose sizes are for another version of the recipe, or not for a tin */
const SKIPPED_SECTION =
  /^\W*(?:ingredients|tips|variations?|troubleshooting|make ahead|storage|storing|notes|to serve|serving)\b/i;

/**
 * Finds the one tin or baking dish a recipe asks for, in centimetres:
 *
 * - "20 cm round cake tin, 8 cm deep" → round, 20
 * - "Baking dish about 30 x 20 cm" → rectangular, 20 x 30
 * - "9-inch springform pan" → round, 23
 *
 * Null when there is none or it isn't certain: a size without a shape, two
 * different tins, alternatives ("or 23 cm round") or several of the same tin.
 */
export function findTin(markdown: string): Tin | null {
  const mentions: Array<Omit<Tin, "shape"> & { shape: TinShape | null }> = [];
  let isSkipped = false;

  for (const line of markdown.split("\n")) {
    const heading = line.match(/^\s{0,3}#{1,6}\s+(.*)/);
    if (heading) isSkipped = SKIPPED_SECTION.test(heading[1]!);
    if (isSkipped) continue;

    for (const match of line.matchAll(MENTION)) {
      const groups = match.groups!;
      const size = (groups.size ?? groups.sizeAfter)!;
      const name = `${groups.name ?? groups.nameBefore}${groups.shapeAfter ?? ""}`;
      const after = line.slice(match.index + match[0].length);
      if (
        /\b(?:oval|tins|pans|dishes|springforms)\b/i.test(name) ||
        ALTERNATIVE_SIZE.test(after)
      ) {
        return null;
      }

      const isMetric = /cm|cent/i.test(size);
      const sides = [...size.matchAll(NUMBERS)].map(([text]) => {
        const side = parseNumber(text) ?? 0;
        return isMetric ? side : convertTinSize(side, "cm");
      });
      const [width, length] = sides.slice(0, 2).sort((a, b) => a - b) as [
        number,
        number?,
      ];
      if (![width, length ?? width].every(isTinSize)) return null;

      const shape =
        length !== undefined
          ? length === width
            ? "square"
            : "rectangular"
          : /\bsquare\b/i.test(name)
            ? "square"
            : /\b(?:round|springform|tart|flan|quiche|pie|sandwich)\b/i.test(
                  name,
                )
              ? "round"
              : null;
      mentions.push({ shape, width, length: length ?? width });
    }
  }

  const tin = mentions.find(({ shape }) => shape);
  // "The 20 cm tin" further on is the same tin, only without its shape
  const isCertain = mentions.every(
    ({ shape, width, length }) =>
      width === tin?.width &&
      length === tin.length &&
      (!shape || shape === tin.shape),
  );
  return tin?.shape && isCertain ? { ...tin, shape: tin.shape } : null;
}
