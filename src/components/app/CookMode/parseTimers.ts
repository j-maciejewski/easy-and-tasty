import {
  findTemperatures,
  NUMBER_PATTERN,
  parseNumber,
  RANGE_SEPARATOR_PATTERN,
  type Units,
} from "@/utils";

import type { StepIngredient, StepMention } from "./matchIngredients";

export type DetectedTimer = {
  /** Index of the duration in the step text */
  start: number;
  end: number;
  /** The duration as written, e.g. "25-30 minutes" */
  text: string;
  /** The timer counts down the lower bound of a range: check, then add more */
  seconds: number;
  maxSeconds: number | null;
};

const NUMBER_WORDS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  twelve: 12,
  fifteen: 15,
  twenty: 20,
  thirty: 30,
  forty: 40,
  "forty-five": 45,
  sixty: 60,
};

const UNIT_SECONDS: Array<[RegExp, number]> = [
  [/^h/i, 3600],
  [/^m/i, 60],
  [/^s/i, 1],
];

const AMOUNT = `(?:${NUMBER_PATTERN}|${Object.keys(NUMBER_WORDS)
  .sort((a, b) => b.length - a.length)
  .join("|")})`;

const DURATION = new RegExp(
  `(?<![\\p{L}\\d/.,])(?:(half\\s+an?)|(an?)|(${AMOUNT})(?:${RANGE_SEPARATOR_PATTERN}(${AMOUNT}))?)` +
    "(?:\\s*|-)(hours?|hrs?|minutes?|mins?|seconds?|secs?)(?![\\p{L}])(\\s+and\\s+a\\s+half\\b)?",
  "giu",
);

const MAX_SECONDS = 24 * 3600;

const parseAmount = (text: string) =>
  NUMBER_WORDS[text.toLowerCase()] ?? parseNumber(text);

type Duration = {
  start: number;
  end: number;
  seconds: number;
  maxSeconds: number | null;
  unitSeconds: number;
};

function findDurations(text: string): Duration[] {
  const durations: Duration[] = [];

  for (const match of text.matchAll(DURATION)) {
    const [whole, half, article, amount, rangeEnd, unit, andAHalf] = match;
    const unitSeconds =
      UNIT_SECONDS.find(([pattern]) => pattern.test(unit!))?.[1] ?? 60;

    // "a second layer", "one second" are ordinals/idioms far more often than durations
    if (unitSeconds === 1 && !/\d/.test(amount ?? "")) continue;

    const base = half ? 0.5 : article ? 1 : parseAmount(amount!);
    const min = base !== null && andAHalf && !rangeEnd ? base + 0.5 : base;
    const max = rangeEnd ? parseAmount(rangeEnd) : null;
    if (min === null || min <= 0 || (rangeEnd && (max === null || max <= min)))
      continue;

    durations.push({
      start: match.index,
      end: match.index + whole.length,
      seconds: Math.round(min * unitSeconds),
      maxSeconds: max === null ? null : Math.round(max * unitSeconds),
      unitSeconds,
    });
  }

  return durations;
}

/**
 * Finds cooking durations in a step so they can become timers:
 * "Simmer for 10 minutes", "bake 25-30 mins", "rest 1 hr 15 min",
 * "half an hour", "1½ hours". Compound durations ("1 hour and 30 minutes")
 * are one timer; ranges count down their lower bound.
 */
export function parseTimers(text: string): DetectedTimer[] {
  const merged: Duration[] = [];

  for (const duration of findDurations(text)) {
    const previous = merged.at(-1);

    // "1 hour 30 minutes": a smaller unit right after a plain duration
    if (
      previous &&
      previous.maxSeconds === null &&
      duration.maxSeconds === null &&
      duration.unitSeconds < previous.unitSeconds &&
      /^\s*(?:,|and)?\s*$/i.test(text.slice(previous.end, duration.start))
    ) {
      previous.end = duration.end;
      previous.seconds += duration.seconds;
      previous.unitSeconds = duration.unitSeconds;
      continue;
    }

    merged.push({ ...duration });
  }

  return merged
    .filter(({ seconds }) => seconds > 0 && seconds <= MAX_SECONDS)
    .map(({ start, end, seconds, maxSeconds }) => ({
      start,
      end,
      text: text.slice(start, end),
      seconds,
      maxSeconds,
    }));
}

export type StepSegment =
  | { type: "text"; text: string }
  | { type: "timer"; timer: DetectedTimer }
  | ({ type: "temperature" } & Record<Units, string>)
  | { type: "ingredient"; text: string; ingredients: StepIngredient[] };

/** Splits a step into plain text and the timers, temperatures and ingredients in it */
export function segmentStep(
  text: string,
  mentions: StepMention[] = [],
): StepSegment[] {
  const segments: StepSegment[] = [];
  let cursor = 0;

  const found: Array<{ start: number; end: number; segment: StepSegment }> = [
    ...parseTimers(text).map((timer) => ({
      start: timer.start,
      end: timer.end,
      segment: { type: "timer" as const, timer },
    })),
    ...findTemperatures(text).map(({ start, end, metric, us }) => ({
      start,
      end,
      segment: { type: "temperature" as const, metric, us },
    })),
    ...mentions.map(({ start, end, ingredients }) => ({
      start,
      end,
      segment: {
        type: "ingredient" as const,
        text: text.slice(start, end),
        ingredients,
      },
    })),
  ].sort((a, b) => a.start - b.start);

  for (const { start, end, segment } of found) {
    if (start < cursor) continue;
    if (start > cursor) {
      segments.push({ type: "text", text: text.slice(cursor, start) });
    }
    segments.push(segment);
    cursor = end;
  }

  if (cursor < text.length) {
    segments.push({ type: "text", text: text.slice(cursor) });
  }

  return segments;
}

/** "1:05:09" or "4:30" */
export function formatCountdown(totalSeconds: number): string {
  const seconds = Math.max(0, Math.ceil(totalSeconds));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = String(seconds % 60).padStart(2, "0");

  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, "0")}:${rest}`
    : `${minutes}:${rest}`;
}

/** "1 hour 30 minutes", for labels and screen readers */
export function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const plural = (value: number, unit: string) =>
    `${value} ${unit}${value === 1 ? "" : "s"}`;

  return [
    hours && plural(hours, "hour"),
    minutes && plural(minutes, "minute"),
    seconds && plural(seconds, "second"),
  ]
    .filter(Boolean)
    .join(" ");
}
