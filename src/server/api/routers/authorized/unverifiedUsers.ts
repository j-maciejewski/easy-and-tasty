import { and, eq, isNotNull, isNull, lt } from "drizzle-orm";

import { users } from "@/server/db/schema";

const DAY = 24 * 60 * 60 * 1000;

/** Unverified password viewer accounts created more than `olderThanDays` days before `now`.
 * OAuth users have no password and a null `emailVerified` (next-auth never sets it), so they must not match. */
export const staleUnverifiedUsers = (olderThanDays: number, now = Date.now()) =>
  and(
    isNull(users.emailVerified),
    isNotNull(users.password),
    eq(users.role, "viewer"),
    lt(users.createdAt, new Date(now - olderThanDays * DAY)),
  );
