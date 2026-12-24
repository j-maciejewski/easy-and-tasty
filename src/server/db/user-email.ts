import { and, isNotNull, isNull, or, sql } from "drizzle-orm";

import { normalizeEmail } from "@/lib/email";
import { users } from "@/server/db/schema";

/**
 * Case-insensitive match on `users.email`. Comparing `lower(email)` lets the query use the
 * unique `lower(email)` index and still matches rows stored before emails were normalized.
 */
export const userEmailEquals = (email: string) =>
  sql`lower(${users.email}) = ${normalizeEmail(email)}`;

// Google sign-ups have no password and a null `emailVerified` (next-auth never sets it), but Google
// has verified their address.
export const isVerified = or(
  isNotNull(users.emailVerified),
  isNull(users.password),
);
export const isUnverified = and(
  isNull(users.emailVerified),
  isNotNull(users.password),
);
