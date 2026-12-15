import { and, eq } from "drizzle-orm";
import type { Adapter, AdapterAccount, AdapterUser } from "next-auth/adapters";

import { normalizeEmail } from "@/lib/email";
import type { db as appDb } from "@/server/db";
import {
  accounts,
  sessions,
  users,
  verificationTokens,
} from "@/server/db/schema";
import { userEmailEquals } from "@/server/db/user-email";

type Database = typeof appDb;

// Only what next-auth needs: the password hash never leaves the database.
const adapterUserColumns = {
  id: users.id,
  name: users.name,
  email: users.email,
  emailVerified: users.emailVerified,
  role: users.role,
  preferences: users.preferences,
};

type AccountKey = Pick<AdapterAccount, "provider" | "providerAccountId">;

type UserValues = Partial<
  Pick<typeof users.$inferInsert, "name" | "email" | "emailVerified">
>;

/**
 * Maps a next-auth user to user columns, keeping only fields that are set and
 * normalizing the email like sign-up does.
 * OAuth profiles also carry `image`, which is dropped on purpose: the app
 * stores no profile images.
 */
export const toUserValues = (user: Partial<AdapterUser>): UserValues => {
  const values: UserValues = {};
  if (user.name !== undefined) values.name = user.name;
  if (user.email !== undefined) values.email = normalizeEmail(user.email);
  if (user.emailVerified !== undefined) {
    values.emailVerified = user.emailVerified;
  }
  return values;
};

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

const accountMatches = ({ provider, providerAccountId }: AccountKey) =>
  and(
    eq(accounts.provider, provider),
    eq(accounts.providerAccountId, providerAccountId),
  );

/**
 * next-auth adapter over this app's own tables. `@auth/drizzle-adapter`
 * requires the users table to have an `image` column, which this schema
 * deliberately doesn't have.
 */
export const createAuthAdapter = (db: Database): Adapter => ({
  async createUser(user: Omit<AdapterUser, "id">) {
    const [created] = await db
      .insert(users)
      .values({ ...toUserValues(user), email: normalizeEmail(user.email) })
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

  async getUserByAccount(account) {
    const [result] = await db
      .select({ user: adapterUserColumns })
      .from(accounts)
      .innerJoin(users, eq(accounts.userId, users.id))
      .where(accountMatches(account));
    return result?.user ?? null;
  },

  async updateUser(user) {
    const values = toUserValues(user);
    // e.g. only `image` changed: nothing to write, and drizzle rejects an
    // empty SET.
    const [updated] =
      Object.keys(values).length === 0
        ? await db
            .select(adapterUserColumns)
            .from(users)
            .where(eq(users.id, user.id))
        : await db
            .update(users)
            .set(values)
            .where(eq(users.id, user.id))
            .returning(adapterUserColumns);
    if (!updated) throw new Error("No user found.");
    return updated;
  },

  async deleteUser(id) {
    await db.delete(users).where(eq(users.id, id));
  },

  async linkAccount(account: AdapterAccount) {
    await db.insert(accounts).values(toAccountValues(account));
  },

  async unlinkAccount(account: AccountKey) {
    await db.delete(accounts).where(accountMatches(account));
  },

  async createSession(session) {
    const [created] = await db.insert(sessions).values(session).returning();
    if (!created) throw new Error("Failed to create session.");
    return created;
  },

  async getSessionAndUser(sessionToken) {
    const [result] = await db
      .select({ session: sessions, user: adapterUserColumns })
      .from(sessions)
      .innerJoin(users, eq(sessions.userId, users.id))
      .where(eq(sessions.sessionToken, sessionToken));
    return result ?? null;
  },

  async updateSession(session) {
    const [updated] = await db
      .update(sessions)
      .set(session)
      .where(eq(sessions.sessionToken, session.sessionToken))
      .returning();
    return updated;
  },

  async deleteSession(sessionToken) {
    await db.delete(sessions).where(eq(sessions.sessionToken, sessionToken));
  },

  async createVerificationToken(token) {
    const [created] = await db
      .insert(verificationTokens)
      .values(token)
      .returning();
    return created;
  },

  async useVerificationToken({ identifier, token }) {
    const [used] = await db
      .delete(verificationTokens)
      .where(
        and(
          eq(verificationTokens.identifier, identifier),
          eq(verificationTokens.token, token),
        ),
      )
      .returning();
    return used ?? null;
  },
});
