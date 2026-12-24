import { and, eq } from "drizzle-orm";
import type { Adapter, AdapterAccount, AdapterUser } from "next-auth/adapters";

import { normalizeEmail } from "@/lib/email";
import type { db as appDb } from "@/server/db";
import { accounts, users } from "@/server/db/schema";
import { userEmailEquals } from "@/server/db/user-email";

// Only what next-auth needs: the password hash never leaves the database.
const adapterUserColumns = {
  id: users.id,
  name: users.name,
  email: users.email,
  emailVerified: users.emailVerified,
  role: users.role,
};

/**
 * Maps a next-auth user to user columns, normalizing the email like sign-up does.
 * OAuth profiles also carry `image`, which is dropped on purpose: the app
 * stores no profile images.
 */
export const toUserValues = (user: Omit<AdapterUser, "id">) => ({
  name: user.name,
  email: normalizeEmail(user.email),
  emailVerified: user.emailVerified,
});

export const toAccountValues = (account: AdapterAccount) => ({
  userId: account.userId,
  type: account.type,
  provider: account.provider,
  providerAccountId: account.providerAccountId,
  refresh_token: account.refresh_token,
  access_token: account.access_token,
  expires_at: account.expires_at,
  token_type: account.token_type,
  scope: account.scope,
  id_token: account.id_token,
  session_state: account.session_state,
});

/**
 * next-auth adapter over this app's own tables. `@auth/drizzle-adapter`
 * requires the users table to have an `image` column, which this schema
 * deliberately doesn't have. Only the methods OAuth sign-in calls: sessions
 * are JWTs and there is no email provider.
 */
export const createAuthAdapter = (db: typeof appDb): Adapter => ({
  async createUser(user: Omit<AdapterUser, "id">) {
    const [created] = await db
      .insert(users)
      .values(toUserValues(user))
      .returning(adapterUserColumns);
    if (!created) throw new Error("Failed to create user.");
    return created;
  },

  async getUser(id) {
    const [user] = await db
      .select(adapterUserColumns)
      .from(users)
      .where(eq(users.id, id));
    return user ?? null;
  },

  async getUserByEmail(email) {
    const [user] = await db
      .select(adapterUserColumns)
      .from(users)
      .where(userEmailEquals(email));
    return user ?? null;
  },

  async getUserByAccount({ provider, providerAccountId }) {
    const [result] = await db
      .select({ user: adapterUserColumns })
      .from(accounts)
      .innerJoin(users, eq(accounts.userId, users.id))
      .where(
        and(
          eq(accounts.provider, provider),
          eq(accounts.providerAccountId, providerAccountId),
        ),
      );
    return result?.user ?? null;
  },

  async linkAccount(account: AdapterAccount) {
    await db.insert(accounts).values(toAccountValues(account));
  },
});
