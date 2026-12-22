import { describe, expect, it } from "vitest";

import {
  DIGEST_MIN_INTERVAL_MS,
  hasTimeToSend,
  isResumable,
  SEND_MAX_DURATION_S,
  shouldSendDigest,
} from "./schedule";

const NOW = Date.UTC(2026, 0, 15, 8, 0, 0);
const base = {
  lastSentAt: null,
  recipeCount: 3,
  subscriberCount: 10,
  now: NOW,
};

describe("hasTimeToSend", () => {
  it("stops before the function is killed", () => {
    expect(hasTimeToSend(NOW, NOW)).toBe(true);
    expect(hasTimeToSend(NOW, NOW + (SEND_MAX_DURATION_S - 5) * 1000)).toBe(
      false,
    );
  });
});

describe("shouldSendDigest", () => {
  it("sends the first digest", () => {
    expect(shouldSendDigest(base)).toEqual({ send: true });
  });

  it("skips within 6 days of the last send", () => {
    const lastSentAt = new Date(NOW - DIGEST_MIN_INTERVAL_MS + 1);
    expect(shouldSendDigest({ ...base, lastSentAt })).toEqual({
      send: false,
      reason: "recently-sent",
    });
  });

  it("sends once 6 days have passed", () => {
    const lastSentAt = new Date(NOW - DIGEST_MIN_INTERVAL_MS);
    expect(shouldSendDigest({ ...base, lastSentAt })).toEqual({ send: true });
  });

  it("skips when no recipes were published", () => {
    expect(shouldSendDigest({ ...base, recipeCount: 0 })).toEqual({
      send: false,
      reason: "no-recipes",
    });
  });

  it("skips when nobody is subscribed", () => {
    expect(shouldSendDigest({ ...base, subscriberCount: 0 })).toEqual({
      send: false,
      reason: "no-subscribers",
    });
  });
});

describe("isResumable", () => {
  const ago = (ms: number) => new Date(NOW - ms).toISOString();
  const stalled = { at: ago(SEND_MAX_DURATION_S * 1000), after: null };

  it("resumes a send whose request can no longer be running", () => {
    expect(isResumable(ago(60 * 60 * 1000), stalled, NOW)).toBe(true);
  });

  it("leaves finished, running and old sends alone", () => {
    const hourAgo = ago(60 * 60 * 1000);
    expect(isResumable(hourAgo, undefined, NOW)).toBe(false);
    expect(isResumable(hourAgo, { at: ago(1000), after: null }, NOW)).toBe(
      false,
    );
    expect(isResumable(ago(DIGEST_MIN_INTERVAL_MS), stalled, NOW)).toBe(false);
  });
});
