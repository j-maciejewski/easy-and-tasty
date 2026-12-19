import { describe, expect, it } from "vitest";

import { DIGEST_MIN_INTERVAL_MS, shouldSendDigest } from "./schedule";

const NOW = Date.UTC(2026, 0, 15, 8, 0, 0);
const base = {
  lastSentAt: null,
  recipeCount: 3,
  subscriberCount: 10,
  now: NOW,
};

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
