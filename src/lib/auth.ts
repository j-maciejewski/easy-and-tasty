import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { compare } from "bcryptjs";
import { eq } from "drizzle-orm";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

import { env } from "@/env";
import { getClientIp, limitLogin } from "@/server/auth/authRateLimits";
import { db } from "@/server/db";
import {
  accounts,
  sessions,
  users,
  verificationTokens,
} from "@/server/db/schema";
import { userEmailEquals } from "@/server/db/user-email";

type AdapterUsersTable = NonNullable<
  Parameters<typeof DrizzleAdapter<typeof db>>[1]
>["usersTable"];

// The adapter's table type demands an `image` column, which this schema has
// no use for (avatars aren't shown). The adapter only references `id` and
// `email` by name and otherwise reads and writes whole rows, and drizzle drops
// insert keys that aren't columns, so a Google profile image is just ignored.
const adapterUsersTable = users as unknown as AdapterUsersTable;

export const authOptions: NextAuthOptions = {
  adapter: DrizzleAdapter(db, {
    usersTable: adapterUsersTable,
    accountsTable: accounts,
    sessionsTable: sessions,
    verificationTokensTable: verificationTokens,
  }),
  providers: [
    ...(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
          }),
        ]
      : []),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Checked before the bcrypt compare, so throttled guesses cost no hashing
        if (!limitLogin(getClientIp(req?.headers), credentials.email).allowed) {
          throw new Error("TooManyAttempts");
        }

        const user = await db.query.users.findFirst({
          where: userEmailEquals(credentials.email),
        });

        if (!user?.password) {
          return null;
        }

        const isPasswordValid = await compare(
          credentials.password,
          user.password,
        );

        if (!isPasswordValid) {
          return null;
        }

        // Surfaced to the client as `error` in the signIn() result
        if (!user.emailVerified) {
          throw new Error("EmailNotVerified");
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          preferences: user.preferences,
        };
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!;
        // `token.role` is refreshed from the DB in the jwt callback, which
        // always runs before this one.
        session.user.role = token.role as string | undefined;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.preferences = user.preferences;
        return token;
      }

      // Re-read the role on every session read (/api/auth/session,
      // getServerSession) so promotions/demotions take effect without a
      // re-login. When this runs via /api/auth/session, next-auth re-encodes
      // the session cookie, so the middleware's getToken() sees the new role.
      // One primary-key lookup per call is acceptable at this app's scale.
      const userId = token.sub ?? (token.id as string | undefined);
      if (userId) {
        const dbUser = await db.query.users.findFirst({
          columns: { role: true },
          where: eq(users.id, userId),
        });
        // Deleted user -> no role, which the middleware treats as no access.
        token.role = dbUser?.role;
      }
      return token;
    },
  },
};
