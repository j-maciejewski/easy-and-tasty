import { parseQuantity, singularize } from "@/utils";

import type { IngredientGroup } from "./splitIngredientsSection";

export type StepIngredient = {
  /** The whole ingredient line, so scaling and converting work as in the list */
  text: string;
  /** Group name, when it is needed to tell the candidates apart */
  group: string | null;
  /** Other steps use a part of it, so this is more than one step needs */
  isTotal: boolean;
};

export type StepMention = {
  start: number;
  end: number;
  ingredients: StepIngredient[];
};

export type CookStep = { text: string; mentions: StepMention[] };

const words = (list: string) => new Set(list.trim().split(/\s+/));

/** Too vague on their own: "the sauce" is rarely the soy sauce. Longer names ending in them are fine */
const VAGUE = words(`
  sauce paste powder juice mix mixture seasoning leaf seed cube sprig stick
  piece slice strip sheet crumb cheese purée puree flake spice herb extract
  essence ring chunk wedge clove stalk bunch handful pinch dash splash tin can
  jar packet sachet head meat vegetable nut fruit topping filling dressing
  broth cake roll ball bone skin peel shell half quarter batch base syrup
  steak square spread knob drop bulb thread kernel pod root stem floret
  g kg ml l litre cl cm mm tbsp tsp cup oz lb
  small medium large thick thin fine whole fresh dried dry raw ripe hot cold
  warm lukewarm boiling chilled frozen sweet sour bitter mild strong plain
  light dark red green white black brown yellow orange purple golden smoked
  salted unsalted firm lean boneless skinless bone-in skin-on skinned good
  floury waxy extra optional more each other water-packed few half-fat full-fat
`);

/** A comma after one of these continues the name: "bone-in, skin-on chicken" */
const ADJECTIVE_BEFORE_COMMA = words(`
  boneless skinless bone-in skin-on firm ripe dry lean fresh large small medium
  thick thin
`);

/** Dropped from the end of a name, so "garlic cloves" are also "garlic" */
const PARTS =
  /^(?:chicken|beef|pork|lamb|veal|duck|turkey|rabbit|goat|salmon|cod|haddock|tuna|trout|mackerel|hake|halibut|monkfish|fish) (?:thigh|breast|leg|wing|drumstick|mince|fillet|shoulder|belly|loin|tenderloin|neck|shank|shin|chuck|cheek|rump|sirloin|topside|brisket|rib|chop|steak|escalope|cutlet|piece)$|^(?:garlic|fennel|celery|lemongrass|rhubarb|cinnamon|saffron|vanilla|basil|mint|parsley|coriander|thyme|rosemary|sage|oregano|dill|tarragon|marjoram|spinach|lettuce|cabbage|perilla|romaine) (?:clove|bulb|stalk|stick|thread|leaf|sprig|extract|frond|head)$/;

/** Not a kind of their last word: "the milk" isn't the coconut milk */
const COMPOUND =
  /(?:^| )(?:(?:coconut|condensed|evaporated|almond|oat|soy|soya) milk|(?:coconut|sour|soured|clotted) cream|(?:peanut|almond|cocoa|nut) butter|spring onion|butter bean|cooking water|(?:rose|orange blossom|sparkling|soda) water|(?:baking|bicarbonate of) soda|ice cream|vanilla sugar|egg (?:white|yolk)|water chestnut|(?:cayenne|aleppo|sichuan) pepper)$/;

const CITRUS = words("lemon lime orange grapefruit");

const SPICE_PEPPER = /(?:^| )(?:black|white|ground|crushed) pepper$/;

/** "lamb or chicken stock" is two stocks, not lamb */
const SHARED_NOUN =
  /(?<!\bwater)(\s+(?:or|and)\s+(?:\p{L}+ )+(stock|broth|vinegar|paste|powder|juice)\b)/giu;

/** Words that can stand between a sentence and an ingredient's name */
const BEFORE = words("the your and or with plus add adding then all");
const STAPLES = words("water oil butter flour salt sugar pepper");
/** Most water in a step is from the tap: only "add the water", not "until the water runs clear" */
const ADDS_WATER =
  /\b(?:add|in|into|over|with|and|put|pour|bring|whisk|heat|boil),? the(?: \p{L}+)?$/iu;
const AFTER_WATER = words("and or to into in until for with");

/** Anything else after a name may be a noun that changes it: "garlic oil" */
const AFTER = words(`
  and or in into for to with is are was were if until over on onto together out
  should as only from so have has at by may while when once before after through
  will can must among around between just then again but aside evenly well under
  across completely gradually slowly gently lightly thinly finely carefully
  separately alongside dry skin-side breast-side cut-side fat-side runs turns
  melts foams softens starts begins dissolves separates cooks reaches absorbs
  thickens browns sizzles releases looks feels stays comes become becomes
`);

/** Only some of the ingredient is meant */
const PARTIAL =
  /\b(?:remaining|remainder|reserved|rest|leftover|half|halves|third|quarter|most|some|more|extra|little|bit|few|pinch(?:es)?|splash(?:es)?|dash|drizzle|drop|drops|knob|spoonfuls?|handfuls?|sprinkling|sprinkle|ladle(?:ful)?s?|cups?|tbsp|tsp|tablespoons?|teaspoons?|\d+\s?(?:g|kg|ml|l|litres?)|another|excess|first|last|each|every|one|two|three|four)\b/i;
const PARTIAL_REACH = 5;

const TO_TASTE = /\b(?:taste|tasting|adjust|(?:as|if) (?:needed|necessary))\b/i;
const COMBINED =
  /^(?:,| and| or)(?: \p{L}+){1,3} (?:mixture|mix|marinade|dressing|slurry|water)\b/u;

const HAS_AMOUNT = /\d|[¼½¾⅓⅔⅛]|\b(?:handful|pinch|bunch|few|sprig|dash|knob)/i;
const MAX_CANDIDATES = 3;

const WORD = /\p{L}+(?:['’-]\p{L}+)*/gu;

const normalize = (text: string) =>
  (text.toLowerCase().match(WORD) ?? []).map(singularize);

type Ingredient = {
  text: string;
  group: string | null;
  names: Set<string>;
  words: Set<string>;
};

const ASIDE =
  /\s(?:for|to|at|from|in|cut|on|without|if|such|as|until|into|about|per)\s.*$/i;

/** Every way a step may write a name: "white onion" and "onion", "garlic clove" and "garlic" */
function addNames(names: Set<string>, phrase: string) {
  const tokens = normalize(
    phrase.replace(ASIDE, "").replace(/\s+spice mix\s*$/i, ""),
  );
  for (
    let start = Math.max(0, tokens.length - 4);
    start < tokens.length;
    start++
  ) {
    const name = tokens.slice(start).join(" ");
    if (start === tokens.length - 1 && VAGUE.has(name)) continue;
    // "a pinch of Aleppo pepper", but not "bicarbonate of soda"
    if (tokens[start] === "of" || tokens[start] === "a") continue;
    if (tokens[start + 1] === "of" && VAGUE.has(tokens[start]!)) continue;
    names.add(name);
    if (PARTS.test(name)) names.add(tokens[start]!);
    if (
      COMPOUND.test(name) &&
      !COMPOUND.test(tokens.slice(start + 1).join(" "))
    )
      return;
  }
}

/** "80 ml cane vinegar or white wine vinegar, to serve" → its two names */
function getNames(line: string): Set<string> {
  const names = new Set<string>();
  const [first = "", ...asides] = line
    .replace(SHARED_NOUN, " $2$1")
    .replace(/\(([^)]*)\)([^(]*)/g, "$2 ( $1")
    .split("(");
  const segments = first.split(/[,;:]/);

  let index = 0;
  let main = segments[0]!;
  while (
    index < segments.length - 1 &&
    ADJECTIVE_BEFORE_COMMA.has(normalize(main).at(-1) ?? "")
  ) {
    main = segments[++index]!;
  }
  const isList = /\beach\b/i.test(main);
  const tail = segments.slice(index + 1);
  for (const segment of [
    main,
    ...tail.filter((s) => isList || /^\s*or\b/i.test(s)),
  ]) {
    for (const phrase of segment.split(
      /\s+(?:or|and|plus|with)\s+|^\s*(?:or|and)\s+/i,
    )) {
      addNames(names, phrase);
    }
  }
  // "beaten, with 1 tbsp milk": an amount of something else
  for (const phrase of [...tail, ...asides]
    .join(",")
    .split(/[,;]|\b(?:or|and|plus|with)\b/)) {
    const quantity = parseQuantity(phrase);
    if (quantity) addNames(names, phrase.slice(quantity.end));
  }
  // "Juice and finely grated zest of 1 lemon"
  const written = normalize(line);
  for (const fruit of written.filter((word) => CITRUS.has(word))) {
    for (const part of ["juice", "zest"]) {
      if (written.includes(part)) names.add(`${fruit} ${part}`);
    }
  }
  return names;
}

/**
 * Finds where a step names an ingredient, for showing its amount there.
 *
 * A wrong amount is worse than none, so a name only counts between words known
 * to leave its meaning alone, and not where the step says or implies an amount
 * of its own ("the remaining butter", "1 tbsp of the oil", "salt to taste").
 * A name that fits several ingredients comes with all of them.
 */
export function createStepMatcher(groups: IngredientGroup[], steps: string[]) {
  const ingredients = groups.flatMap(({ title, items }) =>
    items.map(
      (text): Ingredient => ({
        text,
        group: title,
        names: getNames(text),
        words: new Set(normalize(text)),
      }),
    ),
  );
  const byName = new Map<string, Ingredient[]>();
  for (const ingredient of ingredients) {
    for (const name of ingredient.names) {
      byName.set(name, [...(byName.get(name) ?? []), ingredient]);
    }
  }
  const inParts = new Set<Ingredient>();

  const find = (step: string) => {
    const tokens = [...step.matchAll(WORD)].map((match) => ({
      start: match.index,
      end: match.index + match[0].length,
      written: match[0].toLowerCase(),
      word: singularize(match[0].toLowerCase()),
    }));
    const found: Array<{
      start: number;
      end: number;
      candidates: Ingredient[];
    }> = [];
    const seen = new Set<Ingredient>();

    for (let index = 0; index < tokens.length; index++) {
      let size = Math.min(4, tokens.length - index);
      let candidates: Ingredient[] = [];
      for (; size > 0; size--) {
        const { start } = tokens[index]!;
        const { end } = tokens[index + size - 1]!;
        if (!/^[\p{L}'’ -]+$/u.test(step.slice(start, end))) continue;
        candidates =
          byName.get(
            tokens
              .slice(index, index + size)
              .map((t) => t.word)
              .join(" "),
          ) ?? [];
        if (candidates.length > 0) break;
      }
      if (candidates.length === 0) continue;

      const first = tokens[index]!;
      const last = tokens[index + size - 1]!;
      const nameStart = index;
      index += size - 1;

      const before = step.slice(0, first.start);
      const after = step.slice(last.end);
      const sentenceStart =
        Math.max(before.lastIndexOf(". "), before.lastIndexOf("; ")) + 1;
      const sentence = step
        .slice(sentenceStart)
        .match(/^.*?(?:[.;](?=\s|$)|$)/s)![0];

      if (last.word === "pepper") {
        const afterSalt = /\bsalt(?:,| and| or)(?: the)? $/i.test(before);
        candidates = candidates.filter(({ names }) => {
          const isSpice =
            names.has("salt") ||
            [...names].some((name) => SPICE_PEPPER.test(name));
          return last.written === "peppers" ? !isSpice : isSpice || !afterSalt;
        });
      }

      // Back over words that describe the ingredient, to the one that decides
      let previous = nameStart - 1;
      let from = first.start;
      while (
        previous >= 0 &&
        step.slice(tokens[previous]!.end, from) === " " &&
        !BEFORE.has(tokens[previous]!.written)
      ) {
        const { word } = tokens[previous]!;
        candidates = candidates.filter((c) => c.words.has(word));
        if (candidates.length === 0) break;
        from = tokens[previous]!.start;
        previous--;
      }
      if (candidates.length === 0) continue;

      const nearby = step.slice(
        Math.max(
          sentenceStart,
          tokens[Math.max(0, previous - PARTIAL_REACH + 1)]?.start ?? 0,
        ),
        from,
      );
      const gap = step.slice(previous >= 0 ? tokens[previous]!.end : 0, from);
      if (/\d/.test(gap) || PARTIAL.test(nearby) || TO_TASTE.test(sentence)) {
        for (const candidate of candidates) {
          if (!TO_TASTE.test(sentence)) inParts.add(candidate);
          seen.add(candidate);
        }
        continue;
      }

      const lead = previous >= 0 ? tokens[previous]!.written : "";
      const isStaple = STAPLES.has(last.word);
      const fitsBefore =
        gap === " "
          ? BEFORE.has(lead) && !(isStaple && lead === "with")
          : /^(?:, |:\s| \()$/.test(gap) && last.word !== "water";
      if (
        last.word === "water" &&
        !ADDS_WATER.test(step.slice(0, from).trimEnd())
      )
        continue;
      const next = after.match(/^ (\p{L}+(?:-\p{L}+)*)/u)?.[1]?.toLowerCase();
      const fitsAfter = next
        ? (last.word === "water" ? AFTER_WATER : AFTER).has(next)
        : /^(?:$|[.,;:!?)](?:\s|$|[).,]))/.test(after);
      if (!fitsBefore || !fitsAfter || COMBINED.test(after)) continue;

      if (candidates.every((candidate) => seen.has(candidate))) continue;
      for (const candidate of candidates) seen.add(candidate);
      if (
        candidates.length > MAX_CANDIDATES ||
        !candidates.some(({ text }) => HAS_AMOUNT.test(text))
      ) {
        continue;
      }
      found.push({ start: first.start, end: last.end, candidates });
    }
    return found;
  };

  for (const step of steps) find(step);

  return (step: string): StepMention[] =>
    find(step).map(({ start, end, candidates }) => ({
      start,
      end,
      ingredients: candidates.map((candidate) => ({
        text: candidate.text,
        group: candidates.length > 1 ? candidate.group : null,
        isTotal: inParts.has(candidate) || /\bdivided\b/i.test(candidate.text),
      })),
    }));
}
