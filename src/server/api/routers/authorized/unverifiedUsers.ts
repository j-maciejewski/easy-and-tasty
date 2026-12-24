import { and, eq, lt } from "drizzle-orm";

import { daysAgo } from "@/server/api/helpers";
import { users } from "@/server/db/schema";
import { isUnverified } from "@/server/db/user-email";

/** Unverified viewer accounts created more than `olderThanDays` days before `now`. */
export const staleUnverifiedUsers = (olderThanDays: number, now = Date.now()) =>
  and(
    isUnverified,
    eq(users.role, "viewer"),
    lt(users.createdAt, daysAgo(olderThanDays, now)),
  );
