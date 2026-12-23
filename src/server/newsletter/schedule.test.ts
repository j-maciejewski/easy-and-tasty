import { describe, expect, it } from "vitest";

import {
  DIGEST_MIN_INTERVAL_MS,
  hasTimeToSend,
  isResumable,
  keysetPages,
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

describe("keysetPages", () => {
  const rows = Array.from({ length: 5 }, (_, i) => ({
    createdAt: `2026-01-0${i + 1}`,
    id: `u${i}`,
  }));
  const source = () => {
    const calls: (string | null)[] = [];
    const fetchPage = async (
      after: { createdAt: string; id: string } | null,
      limit: number,
    ) => {
      calls.push(after?.id ?? null);
      const start = after ? rows.findIndex((r) => r.id === after.id) + 1 : 0;
      return rows.slice(start, start + limit);
    };
    return { calls, fetchPage };
  };
  const collect = async <T>(gen: AsyncGenerator<T>) => {
    const out: T[] = [];
    for await (const row of gen) out.push(row);
    return out;
  };

  it("walks every row in bounded pages, continuing from the last one", async () => {
    const { calls, fetchPage } = source();
    expect(await collect(keysetPages(fetchPage, null, 2))).toEqual(rows);
    expect(calls).toEqual([null, "u1", "u3"]);
  });

  it("starts after the resume cursor", async () => {
    const { fetchPage } = source();
    const ids = (
      await collect(
        keysetPages(fetchPage, { createdAt: "2026-01-03", id: "u2" }, 2),
      )
    ).map((r) => r.id);
    expect(ids).toEqual(["u3", "u4"]);
  });

  it("stops on an exactly full last page after one empty fetch", async () => {
    const { calls, fetchPage } = source();
    expect(
      await collect(
        keysetPages(fetchPage, { createdAt: "2026-01-01", id: "u0" }, 2),
      ),
    ).toHaveLength(4);
    expect(calls).toEqual(["u0", "u2", "u4"]);
  });

  it("fetches no further page once the caller stops", async () => {
    const { calls, fetchPage } = source();
    for await (const row of keysetPages(fetchPage, null, 2)) {
      if (row.id === "u1") break;
    }
    expect(calls).toEqual([null]);
  });
});
