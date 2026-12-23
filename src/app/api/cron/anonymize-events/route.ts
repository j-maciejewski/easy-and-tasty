import { and, inArray, isNotNull, lt, or, type SQL, sql } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import { type NextRequest, NextResponse } from "next/server";

import { EVENT_RETENTION_DAYS } from "@/server/analytics";
import { runInBatches } from "@/server/batches";
import { isCronAuthorized } from "@/server/cron";
import { db } from "@/server/db";
import {
  emailLog,
  events,
  rateLimits,
  recipeCoViews,
  recipeViewStats,
  verificationTokens,
} from "@/server/db/schema";
import { revalidateViewStats } from "@/server/revalidate";

export const maxDuration = 60;

// Room for the batch in flight when the time runs out
const BUDGET_MS = (maxDuration - 15) * 1000;
const BATCH_SIZE = 5000;
const EMAIL_LOG_RETENTION_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

const batchOf = (table: PgTable, where: SQL | undefined, limit: number) =>
  sql`ctid IN (SELECT ctid FROM ${table} WHERE ${where} LIMIT ${limit})`;

const deleteBatch =
  (table: PgTable, where: SQL | undefined) => async (limit: number) =>
    (await db.delete(table).where(batchOf(table, where, limit))).count;

// Deletes old search/engaged events (search terms are free text and neither
// feeds long-term stats); keeps the rest for aggregate counts but removes
// anything that ties them to a visitor or account. Also drops expired rate
// limits, verification tokens and email log rows (the last two hold emails).
// Works in batches so a backlog never holds many row locks or outlives the
// function; whatever is left waits for the next run. The view stats refresh
// goes first: it must run daily, and its seconds come out of the budget.
export async function GET(request: NextRequest) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const startedAt = Date.now();

  // A failed refresh only leaves the stats a day old; the cleanup must still run
  try {
    await db.refreshMaterializedView(recipeViewStats).concurrently();
    await db.refreshMaterializedView(recipeCoViews).concurrently();
    revalidateViewStats();
  } catch (error) {
    console.error("View stats refresh error:", error);
  }

  const cutoff = new Date(startedAt - EVENT_RETENTION_DAYS * DAY_MS);
  const identified = and(
    lt(events.createdAt, cutoff),
    or(isNotNull(events.userId), isNotNull(events.visitorHash)),
  );

  return NextResponse.json(
    await runInBatches(
      {
        deleted: deleteBatch(
          events,
          and(
            lt(events.createdAt, cutoff),
            inArray(events.type, ["search", "engaged"]),
          ),
        ),
        anonymized: async (limit) =>
          (
            await db
              .update(events)
              .set({ userId: null, visitorHash: null })
              .where(batchOf(events, identified, limit))
          ).count,
        verificationTokens: deleteBatch(
          verificationTokens,
          lt(verificationTokens.expires, sql`now()`),
        ),
        emailLog: deleteBatch(
          emailLog,
          lt(
            emailLog.createdAt,
            new Date(startedAt - EMAIL_LOG_RETENTION_DAYS * DAY_MS),
          ),
        ),
        rateLimits: deleteBatch(
          rateLimits,
          lt(rateLimits.expiresAt, sql`now()`),
        ),
      },
      { size: BATCH_SIZE, hasTime: () => Date.now() - startedAt < BUDGET_MS },
    ),
  );
}
