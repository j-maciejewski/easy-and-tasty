import { describe, expect, it } from "vitest";

import {
  formatCountdown,
  formatDuration,
  parseTimers,
  segmentStep,
} from "./parseTimers";

const durations = (text: string) =>
  parseTimers(text).map(({ text, seconds, maxSeconds }) => ({
    text,
    seconds,
    maxSeconds,
  }));

describe("parseTimers", () => {
  it.each([
    ["Simmer for 10 minutes.", "10 minutes", 600],
    ["Cook 5 min", "5 min", 300],
    ["Rest 3 mins", "3 mins", 180],
    ["Bake 1 hr", "1 hr", 3600],
    ["Prove 2 hours", "2 hours", 7200],
    ["Stir for 30 seconds", "30 seconds", 30],
    ["Whisk 45 secs", "45 secs", 45],
    ["Roast 1½ hours", "1½ hours", 5400],
    ["Roast 1 1/2 hours", "1 1/2 hours", 5400],
    ["Roast 1.5 hrs", "1.5 hrs", 5400],
    ["Leave for half an hour", "half an hour", 1800],
    ["Rest for an hour", "an hour", 3600],
    ["Bake an hour and a half", "an hour and a half", 5400],
    ["Bake 2 hours and a half", "2 hours and a half", 9000],
    ["Chill for twenty minutes", "twenty minutes", 1200],
    ["Boil 5-minute eggs", "5-minute", 300],
  ])("finds the duration in %j", (text, match, seconds) => {
    expect(durations(text)).toEqual([
      { text: match, seconds, maxSeconds: null },
    ]);
  });

  it("counts down the lower bound of a range", () => {
    expect(durations("Bake 25-30 mins until golden")).toEqual([
      { text: "25-30 mins", seconds: 1500, maxSeconds: 1800 },
    ]);
    expect(durations("Cook 8–10 min")).toEqual([
      { text: "8–10 min", seconds: 480, maxSeconds: 600 },
    ]);
    expect(durations("Cook 2 to 3 minutes")).toEqual([
      { text: "2 to 3 minutes", seconds: 120, maxSeconds: 180 },
    ]);
  });

  it("merges compound durations into one timer", () => {
    expect(durations("Rest 1 hr 15 min")).toEqual([
      { text: "1 hr 15 min", seconds: 4500, maxSeconds: null },
    ]);
    expect(durations("Bake 2 hours and 30 minutes")).toEqual([
      { text: "2 hours and 30 minutes", seconds: 9000, maxSeconds: null },
    ]);
    expect(durations("Cook 1 minute, 30 seconds")).toEqual([
      { text: "1 minute, 30 seconds", seconds: 90, maxSeconds: null },
    ]);
  });

  it("keeps separate durations apart", () => {
    expect(durations("Fry 5 minutes, then bake 20 minutes.")).toEqual([
      { text: "5 minutes", seconds: 300, maxSeconds: null },
      { text: "20 minutes", seconds: 1200, maxSeconds: null },
    ]);
    // A larger unit after a smaller one isn't a compound duration
    expect(durations("Stir 30 seconds then 1 hour")).toHaveLength(2);
  });

  it("reports where each duration is in the text", () => {
    const [timer] = parseTimers("Simmer for 10 minutes.");
    expect(timer).toMatchObject({ start: 11, end: 21 });
  });

  it("ignores quantities and words that only look like durations", () => {
    expect(parseTimers("Cut into 2 cm pieces")).toEqual([]);
    expect(parseTimers("Boil 2 l water")).toEqual([]);
    expect(parseTimers("Add the minced garlic")).toEqual([]);
    expect(parseTimers("Serve with pizza minutes later")).toEqual([]);
    expect(parseTimers("Reduce for 0 minutes")).toEqual([]);
    expect(parseTimers("Age for 30 hours")).toEqual([]);
    expect(parseTimers("Add a second layer of cheese")).toEqual([]);
    expect(parseTimers("Wait a minute, then stir")).toEqual([]);
    expect(parseTimers("Fry for a minute")).toEqual([]);
    expect(parseTimers("Give it one second")).toEqual([]);
  });
});

describe("segmentStep", () => {
  it("splits a step into text and timers", () => {
    const segments = segmentStep("Boil for 10 minutes, then drain.");
    expect(segments.map((segment) => segment.type)).toEqual([
      "text",
      "timer",
      "text",
    ]);
    expect(segments[0]).toEqual({ type: "text", text: "Boil for " });
    expect(segments[2]).toEqual({ type: "text", text: ", then drain." });
  });

  it("returns the whole step when it has no timers", () => {
    expect(segmentStep("Serve.")).toEqual([{ type: "text", text: "Serve." }]);
  });
});

describe("formatCountdown", () => {
  it.each([
    [0, "0:00"],
    [9.2, "0:10"],
    [270, "4:30"],
    [3909, "1:05:09"],
    [-5, "0:00"],
  ])("formats %s seconds as %s", (seconds, text) => {
    expect(formatCountdown(seconds)).toBe(text);
  });
});

describe("formatDuration", () => {
  it.each([
    [60, "1 minute"],
    [90, "1 minute 30 seconds"],
    [5400, "1 hour 30 minutes"],
    [7200, "2 hours"],
  ])("formats %s seconds as %j", (seconds, text) => {
    expect(formatDuration(seconds)).toBe(text);
  });
});
