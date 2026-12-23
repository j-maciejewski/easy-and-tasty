import { describe, expect, it } from "vitest";

import { spreadDates } from "./dates";

describe("spreadDates", () => {
  const from = new Date("2024-05-01T00:00:00Z");
  const to = new Date("2026-12-20T23:59:59Z");
  const busy = ["2025-01-01", "2026-12-18"];
  const dates = spreadDates(191, from, to, busy);
  const days = dates.map((date) => date.toISOString().slice(0, 10));

  it("returns every item, oldest first, inside the range", () => {
    expect(dates).toHaveLength(191);
    expect(dates.every((date, i) => i === 0 || date > dates[i - 1]!)).toBe(
      true,
    );
    expect(dates[0]! >= from && dates.at(-1)! <= to).toBe(true);
  });

  it("publishes at most two a day, leaves breaks and skips busy days", () => {
    const perDay = new Map<string, number>();
    for (const day of days) perDay.set(day, (perDay.get(day) ?? 0) + 1);
    expect(Math.max(...perDay.values())).toBe(2);
    expect(perDay.size).toBeGreaterThan(130);
    expect(days.some((day) => busy.includes(day))).toBe(false);
  });

  it("is deterministic", () => {
    expect(spreadDates(191, from, to, busy)).toEqual(dates);
  });

  it("refuses a range too short for two a day", () => {
    expect(() =>
      spreadDates(30, from, new Date("2024-05-10T23:00:00Z")),
    ).toThrow();
  });
});
