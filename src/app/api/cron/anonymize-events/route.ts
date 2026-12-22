import { and, inArray, isNotNull, lt, or, sql } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";

import { EVENT_RETENTION_DAYS } from "@/server/analytics";
import { isCronAuthorized } from "@/server/cron";
import { db } from "@/server/db";
import {
  emailLog,
  events,
  rateLimits,
  verificationTokens,
} from "@/server/db/schema";

const EMAIL_LOG_RETENTION_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

// Deletes old search/engaged events (search terms are free text and neither
// feeds long-term stats); keeps the rest for aggregate counts but removes
// anything that ties them to a visitor or account. Also drops expired rate
// limits, verification tokens and email log rows (the last two hold emails).
export async function GET(request: NextRequest) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const cutoff = new Date(Date.now() - EVENT_RETENTION_DAYS * DAY_MS);

  const deleted = await db
    .delete(events)
    .where(
      and(
        lt(events.createdAt, cutoff),
        inArray(events.type, ["search", "engaged"]),
      ),
    );

  const anonymized = await db
    .update(events)
    .set({ userId: null, visitorHash: null })
    .where(
      and(
        lt(events.createdAt, cutoff),
        or(isNotNull(events.userId), isNotNull(events.visitorHash)),
      ),
    );

  await db.delete(rateLimits).where(lt(rateLimits.expiresAt, sql`now()`));
  await db
    .delete(verificationTokens)
    .where(lt(verificationTokens.expires, sql`now()`));
  await db
    .delete(emailLog)
    .where(
      lt(
        emailLog.createdAt,
        new Date(Date.now() - EMAIL_LOG_RETENTION_DAYS * DAY_MS),
      ),
    );

  return NextResponse.json({
    deleted: deleted.count,
    anonymized: anonymized.count,
  });
}
