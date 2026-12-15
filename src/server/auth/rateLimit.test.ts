import { describe, expect, it } from "vitest";

import { consumeAll, createRateLimiter } from "./rateLimit";

const MINUTE = 60 * 1000;

const fakeClock = (start = 0) => {
  let time = start;
  return {
    now: () => time,
    advance: (ms: number) => {
      time += ms;
    },
  };
};

const hit = (limiter: ReturnType<typeof createRateLimiter>, key: string) =>
  consumeAll([[limiter, key]]);

describe("createRateLimiter", () => {
  it("allows up to the limit within the window", () => {
    const clock = fakeClock();
    const limiter = createRateLimiter({
      limit: 3,
      windowMs: MINUTE,
      now: clock.now,
    });

    expect(hit(limiter, "a").allowed).toBe(true);
    expect(hit(limiter, "a").allowed).toBe(true);
    expect(hit(limiter, "a").allowed).toBe(true);
    expect(hit(limiter, "a")).toEqual({ allowed: false, retryAfterMs: MINUTE });
  });

  it("slides: each hit expires a full window after it happened", () => {
    const clock = fakeClock();
    const limiter = createRateLimiter({
      limit: 2,
      windowMs: MINUTE,
      now: clock.now,
    });

    hit(limiter, "a");
    clock.advance(40 * 1000);
    hit(limiter, "a");

    clock.advance(10 * 1000);
    expect(hit(limiter, "a")).toEqual({
      allowed: false,
      retryAfterMs: 10 * 1000,
    });

    // The first hit is now out of the window, the second one isn't
    clock.advance(10 * 1000);
    expect(hit(limiter, "a").allowed).toBe(true);
    expect(hit(limiter, "a")).toEqual({
      allowed: false,
      retryAfterMs: 40 * 1000,
    });
  });

  it("counts each key separately", () => {
    const limiter = createRateLimiter({
      limit: 1,
      windowMs: MINUTE,
      now: () => 0,
    });

    expect(hit(limiter, "a").allowed).toBe(true);
    expect(hit(limiter, "b").allowed).toBe(true);
    expect(hit(limiter, "a").allowed).toBe(false);
  });

  it("does not record refused attempts, so hammering doesn't extend the block", () => {
    const clock = fakeClock();
    const limiter = createRateLimiter({
      limit: 1,
      windowMs: MINUTE,
      now: clock.now,
    });

    hit(limiter, "a");
    for (let i = 0; i < 10; i++) {
      clock.advance(5 * 1000);
      expect(hit(limiter, "a").allowed).toBe(false);
    }

    clock.advance(10 * 1000);
    expect(hit(limiter, "a").allowed).toBe(true);
  });

  it("check does not record an attempt", () => {
    const limiter = createRateLimiter({
      limit: 1,
      windowMs: MINUTE,
      now: () => 0,
    });

    expect(limiter.check("a").allowed).toBe(true);
    expect(limiter.check("a").allowed).toBe(true);
  });

  it("drops the least recently hit key once maxKeys is exceeded", () => {
    const limiter = createRateLimiter({
      limit: 1,
      windowMs: MINUTE,
      maxKeys: 2,
      now: () => 0,
    });

    hit(limiter, "a");
    hit(limiter, "b");
    hit(limiter, "c");

    // "a" was evicted and starts fresh; "b" and "c" are still blocked
    expect(limiter.check("a").allowed).toBe(true);
    expect(limiter.check("b").allowed).toBe(false);
    expect(limiter.check("c").allowed).toBe(false);
  });
});

describe("consumeAll", () => {
  it("records against every limiter only when all of them allow it", () => {
    const tight = createRateLimiter({
      limit: 1,
      windowMs: MINUTE,
      now: () => 0,
    });
    const loose = createRateLimiter({
      limit: 5,
      windowMs: MINUTE,
      now: () => 0,
    });

    expect(
      consumeAll([
        [tight, "ip"],
        [loose, "email"],
      ]).allowed,
    ).toBe(true);
    expect(
      consumeAll([
        [tight, "ip"],
        [loose, "email"],
      ]).allowed,
    ).toBe(false);

    // The refused attempt above didn't use up the loose limiter's quota
    for (let i = 0; i < 4; i++) {
      expect(consumeAll([[loose, "email"]]).allowed).toBe(true);
    }
    expect(consumeAll([[loose, "email"]]).allowed).toBe(false);
  });

  it("reports the longest wait among the limiters that refuse", () => {
    const clock = fakeClock();
    const short = createRateLimiter({
      limit: 1,
      windowMs: MINUTE,
      now: clock.now,
    });
    const long = createRateLimiter({
      limit: 1,
      windowMs: 10 * MINUTE,
      now: clock.now,
    });

    consumeAll([
      [short, "k"],
      [long, "k"],
    ]);

    expect(
      consumeAll([
        [short, "k"],
        [long, "k"],
      ]),
    ).toEqual({
      allowed: false,
      retryAfterMs: 10 * MINUTE,
    });
  });

  it("skips pairs with a null key", () => {
    const limiter = createRateLimiter({
      limit: 1,
      windowMs: MINUTE,
      now: () => 0,
    });

    expect(consumeAll([[limiter, null]]).allowed).toBe(true);
    expect(consumeAll([[limiter, null]]).allowed).toBe(true);
  });
});
