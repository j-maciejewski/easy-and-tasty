import { sql } from "drizzle-orm";

import { normalizeEmail } from "@/lib/email";
import { users } from "@/server/db/schema";

/**
 * Case-insensitive match on `users.email`. Comparing `lower(email)` lets the query use the
 * unique `lower(email)` index and still matches rows stored before emails were normalized.
 */
export const userEmailEquals = (email: string) =>
  sql`lower(${users.email}) = ${normalizeEmail(email)}`;
