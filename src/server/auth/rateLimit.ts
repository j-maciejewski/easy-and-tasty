export type RateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterMs: number };

export type RateLimiter = {
  /** Whether one more attempt for `key` fits in the window, without recording it. */
  check: (key: string) => RateLimitResult;
  record: (key: string) => void;
};

type RateLimiterOptions = {
  limit: number;
  windowMs: number;
  /** Keys tracked at once; the least recently hit key is dropped past this. */
  maxKeys?: number;
  now?: () => number;
};

/**
 * Sliding-window log limiter held in process memory. On serverless every instance keeps its own
 * counts and loses them on a cold start, so this is a best-effort brake on brute force, not a quota.
 */
export const createRateLimiter = ({
  limit,
  windowMs,
  maxKeys = 10_000,
  now = Date.now,
}: RateLimiterOptions): RateLimiter => {
  const hits = new Map<string, number[]>();

  const recentHits = (key: string, at: number) => {
    const fresh = (hits.get(key) ?? []).filter((t) => t > at - windowMs);
    if (fresh.length === 0) hits.delete(key);
    else hits.set(key, fresh);
    return fresh;
  };

  return {
    check: (key) => {
      const at = now();
      const recent = recentHits(key, at);
      if (recent.length < limit) return { allowed: true };
      // The oldest hits that must expire before the count drops below the limit
      const unblockAt = recent[recent.length - limit]! + windowMs;
      return { allowed: false, retryAfterMs: unblockAt - at };
    },

    record: (key) => {
      const at = now();
      const recent = recentHits(key, at);
      // Re-inserting moves the key to the end, so the first key is the least recently hit
      hits.delete(key);
      hits.set(key, [...recent, at]);
      if (hits.size > maxKeys) {
        const oldest = hits.keys().next().value;
        if (oldest !== undefined) hits.delete(oldest);
      }
    },
  };
};

/**
 * Records an attempt against every `[limiter, key]` pair only if all of them allow it. A refused
 * attempt is not recorded, so retrying while blocked doesn't push the block further out.
 * A pair with a null key (e.g. an unknown client IP) is skipped.
 */
export const consumeAll = (
  checks: [RateLimiter, string | null][],
): RateLimitResult => {
  const active = checks.filter(
    (pair): pair is [RateLimiter, string] => pair[1] !== null,
  );

  let retryAfterMs = 0;
  for (const [limiter, key] of active) {
    const result = limiter.check(key);
    if (!result.allowed)
      retryAfterMs = Math.max(retryAfterMs, result.retryAfterMs);
  }
  if (retryAfterMs > 0) return { allowed: false, retryAfterMs };

  for (const [limiter, key] of active) limiter.record(key);
  return { allowed: true };
};
