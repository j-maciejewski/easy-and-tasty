import { type SQL, sql } from "drizzle-orm";
import { TransactionRollbackError } from "drizzle-orm/errors";

import { db } from "@/server/db";
import { rateLimits } from "@/server/db/schema";

export type RateLimitResult =
  { allowed: true } | { allowed: false; retryAfterMs: number };

export type RateLimiter = { name: string; limit: number; windowMs: number };

export const createRateLimiter = (limiter: RateLimiter) => limiter;

const countAttempt = {
  count: sql`CASE WHEN ${rateLimits.expiresAt} <= now() THEN 1 ELSE ${rateLimits.count} + 1 END`,
  expiresAt: sql`CASE WHEN ${rateLimits.expiresAt} <= now() THEN excluded.expires_at ELSE ${rateLimits.expiresAt} END`,
};

/**
 * One counter as a statement to embed in a CTE, e.g. alongside the write it guards. Returns one
 * `allowed` row, or none when `when` is false; unlike consumeAll, nothing is rolled back.
 */
export const consumeSql = (
  { name, limit, windowMs }: RateLimiter,
  key: string,
  when: SQL = sql`true`,
) => sql`
  INSERT INTO ${rateLimits} (${sql.identifier(rateLimits.key.name)}, ${sql.identifier(rateLimits.count.name)}, ${sql.identifier(rateLimits.expiresAt.name)})
  SELECT ${`${name}:${key}`}::text, 1, now() + ${windowMs}::integer * interval '1 millisecond'
  WHERE ${when}
  ON CONFLICT (${sql.identifier(rateLimits.key.name)}) DO UPDATE SET
    ${sql.identifier(rateLimits.count.name)} = ${countAttempt.count},
    ${sql.identifier(rateLimits.expiresAt.name)} = ${countAttempt.expiresAt}
  RETURNING ${rateLimits.count} <= ${limit}::integer AS allowed`;

type Hit = { limit: number; count: number; retryAfterMs: number };

/** Refused when any counter is over its limit; waits for the longest of those windows. */
export const evaluate = (hits: Hit[]): RateLimitResult => {
  const refused = hits.filter((hit) => hit.count > hit.limit);
  if (refused.length === 0) return { allowed: true };
  return {
    allowed: false,
    retryAfterMs: Math.max(...refused.map((hit) => hit.retryAfterMs)),
  };
};

/**
 * Counts an attempt against every `[limiter, key]` pair in Postgres (fixed windows shared by all
 * instances) and keeps the counts only if all of them allow it. A refused attempt is rolled back,
 * so retrying while blocked doesn't push the block further out or burn the other limiters' quota.
 * A pair with a null key (e.g. an unknown client IP) is skipped.
 */
export const consumeAll = async (
  checks: [RateLimiter, string | null][],
): Promise<RateLimitResult> => {
  // Sorted so concurrent transactions lock rows in the same order
  const active = checks
    .filter((pair): pair is [RateLimiter, string] => pair[1] !== null)
    .map(([limiter, key]) => ({ ...limiter, key: `${limiter.name}:${key}` }))
    .sort((a, b) => a.key.localeCompare(b.key));
  if (active.length === 0) return { allowed: true };

  let refused: RateLimitResult | undefined;
  try {
    await db.transaction(async (tx) => {
      const rows = await tx
        .insert(rateLimits)
        .values(
          active.map(({ key, windowMs }) => ({
            key,
            count: 1,
            expiresAt: sql`now() + ${windowMs} * interval '1 millisecond'`,
          })),
        )
        .onConflictDoUpdate({ target: rateLimits.key, set: countAttempt })
        .returning({
          key: rateLimits.key,
          count: rateLimits.count,
          retryAfterMs: sql<number>`(extract(epoch from (${rateLimits.expiresAt} - now())) * 1000)::float8`,
        });

      const limits = new Map(active.map(({ key, limit }) => [key, limit]));
      const result = evaluate(
        rows.map((row) => ({ ...row, limit: limits.get(row.key) ?? 0 })),
      );
      if (!result.allowed) {
        refused = result;
        tx.rollback();
      }
    });
  } catch (error) {
    if (!(error instanceof TransactionRollbackError)) throw error;
  }

  return refused ?? { allowed: true };
};
