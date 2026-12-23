import { initTRPC, TRPCError } from "@trpc/server";
import { getServerSession, type Session } from "next-auth";
import superjson from "superjson";

import { env } from "@/env";
import { authOptions } from "@/lib/auth";
import { isAdmin, isStaff } from "@/lib/roles";
import { toAuditEntry } from "@/server/api/audit";
import { db } from "@/server/db";
import { audit_log } from "@/server/db/schema";

export const createTRPCContext = async (opts: { headers: Headers }) => {
  // Every getServerSession call runs the jwt callback, which queries the
  // user's role, so resolve it lazily and at most once per request.
  let session: Promise<Session | null> | undefined;

  return {
    db,
    getSession: () => {
      session ??= getServerSession(authOptions);
      return session;
    },
    ...opts,
  };
};

const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    // Unexpected errors (e.g. Drizzle's "Failed query: <sql> params: <...>")
    // can leak SQL, table names and bound parameters. In production, hide
    // their details from clients; they are still logged server-side in the
    // route handler's onError.
    if (
      error.code === "INTERNAL_SERVER_ERROR" &&
      env.NODE_ENV === "production"
    ) {
      const { stack: _stack, ...data } = shape.data;
      return {
        ...shape,
        message: "Something went wrong. Please try again later.",
        data,
      };
    }

    return shape;
  },
});

const { middleware } = t;

export const createCallerFactory = t.createCallerFactory;

export const createTRPCRouter = t.router;

export const mergeRouters = t.mergeRouters;

const isAuthenticated = middleware(async ({ ctx, next }) => {
  const session = await ctx.getSession();

  // role is undefined when the jwt callback couldn't confirm the user
  if (!session?.user.role) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "You must be logged in to access this resource",
    });
  }

  return next({
    ctx: {
      ...ctx,
      user: session.user,
    },
  });
});

const isAuthorized = isAuthenticated.unstable_pipe(({ ctx, next }) => {
  if (!isStaff(ctx.user.role)) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "You don't have permission to access this resource",
    });
  }

  return next({ ctx });
});

const withAuditLog = isAuthorized.unstable_pipe(
  async ({ ctx, type, path, getRawInput, next }) => {
    const result = await next();
    if (type !== "mutation" || !result.ok) return result;

    try {
      const entry = toAuditEntry(path, await getRawInput(), result.data);
      if (entry)
        await ctx.db
          .insert(audit_log)
          .values({ ...entry, userId: ctx.user.id });
    } catch (error) {
      console.error("Failed to write audit log entry", path, error);
    }

    return result;
  },
);

export const publicProcedure = t.procedure;

export const authenticatedProcedure = t.procedure.use(isAuthenticated);
/** Editors, admins and the owner. */
export const authorizedProcedure = t.procedure.use(withAuditLog);
/** Admins and the owner. */
export const adminProcedure = authorizedProcedure.use(({ ctx, next }) => {
  if (!isAdmin(ctx.user.role)) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Only admins can access this resource",
    });
  }

  return next();
});
/** For what can't be undone: deleting accounts and mass emails. */
export const ownerProcedure = authorizedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "owner") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Only the owner can access this resource",
    });
  }

  return next();
});
