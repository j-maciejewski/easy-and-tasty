import { and, eq, isNull, lt } from "drizzle-orm";

import { users } from "@/server/db/schema";

const DAY = 24 * 60 * 60 * 1000;

/** Unverified viewer accounts created more than `olderThanDays` days before `now`. */
export const staleUnverifiedUsers = (olderThanDays: number, now = Date.now()) =>
  and(
    isNull(users.emailVerified),
    eq(users.role, "viewer"),
    lt(users.createdAt, new Date(now - olderThanDays * DAY)),
  );
