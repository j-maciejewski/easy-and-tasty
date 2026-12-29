import { compare } from "bcryptjs";
import { eq, sql } from "drizzle-orm";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

import type { AvatarEmoji } from "@/constants";
import { env } from "@/env";
import { createAuthAdapter } from "@/server/auth/adapter";
import { getClientIp, limitLogin } from "@/server/auth/authRateLimits";
import { isIssuedBeforePasswordChange } from "@/server/auth/sessionRevocation";
import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import { userEmailEquals } from "@/server/db/user-email";
import type { Units } from "@/utils";

// Compared against for unknown/passwordless users so response time doesn't reveal which emails exist
const DUMMY_HASH =
  "$2b$10$1fFXQ4asi3SGmwa6Ox2PBOR/UhYAR5RwOt.H0WbYx.QyeNFF.XYtG";

/** Its message is surfaced to the client as `error` in the signIn() result */
class LoginError extends Error {}

const logIn = async (
  credentials: { email: string; password: string } | undefined,
  headers: Parameters<typeof getClientIp>[0],
) => {
  if (!credentials?.email || !credentials.password) return null;

  // Checked before the bcrypt compare, so throttled guesses cost no hashing
  const limit = await limitLogin(getClientIp(headers), credentials.email);
  if (!limit.allowed) throw new LoginError("TooManyAttempts");

  const user = await db.query.users.findFirst({
    where: userEmailEquals(credentials.email),
  });

  const valid = await compare(
    credentials.password,
    user?.password ?? DUMMY_HASH,
  );
  if (!user?.password || !valid) return null;

  if (!user.emailVerified) throw new LoginError("EmailNotVerified");

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
};

export const authOptions: NextAuthOptions = {
  adapter: createAuthAdapter(db),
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
        try {
          return await logIn(credentials, req?.headers);
        } catch (error) {
          if (error instanceof LoginError) throw error;
          // next-auth sends the message to the browser, and a failed query's holds its SQL and values
          console.error("Login error:", error);
          throw new Error("LoginFailed");
        }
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
      // A revoked token (see jwt below) has no sub; an empty object makes
      // getServerSession and useSession return null.
      if (!token.sub) return {} as typeof session;
      session.user.id = token.sub;
      // `token.role` is refreshed from the DB in the jwt callback, which
      // always runs before this one.
      session.user.role = token.role as string | undefined;
      session.user.name = token.name;
      session.user.avatar = token.avatar as AvatarEmoji | null | undefined;
      session.user.units = token.units as Units | null | undefined;
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        return token;
      }

      // Re-read the role and profile on every session read (/api/auth/session,
      // getServerSession) so changes to them take effect without a
      // re-login. When this runs via /api/auth/session, next-auth re-encodes
      // the session cookie, so the middleware's getToken() sees the new role.
      // One primary-key lookup per call is acceptable at this app's scale.
      if (token.sub) {
        const dbUser = await db.query.users.findFirst({
          columns: {
            role: true,
            name: true,
            avatar: true,
            passwordChangedAt: true,
          },
          extras: {
            units:
              sql<Units | null>`${users.preferences}::jsonb ->> 'units'`.as(
                "units",
              ),
          },
          where: eq(users.id, token.sub),
        });
        // Deleted user or password changed since login: drop the identity so
        // the re-encoded cookie is logged out (the middleware sees no role).
        if (
          !dbUser ||
          isIssuedBeforePasswordChange(token.iat, dbUser.passwordChangedAt)
        ) {
          return {};
        }
        token.role = dbUser.role;
        token.name = dbUser.name;
        token.avatar = dbUser.avatar;
        token.units = dbUser.units;
      }
      return token;
    },
  },
};
