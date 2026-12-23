import { TRPCError } from "@trpc/server";
import {
  and,
  asc,
  eq,
  ilike,
  inArray,
  isNotNull,
  isNull,
  or,
  sql,
} from "drizzle-orm";
import { z } from "zod";

import { userEmailFormSchema } from "@/constants";
import { recipeCacheTags } from "@/lib/cacheTags";
import { isStaff } from "@/lib/roles";
import {
  countAll,
  type Database,
  direction,
  orderInput,
  pageInput,
  type Transaction,
  toPagination,
} from "@/server/api/helpers";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  getClientIp,
  limitEmailRequest,
  tooManyAttemptsMessage,
} from "@/server/auth/authRateLimits";
import { sendEmail, sendVerificationEmail } from "@/server/auth/email";
import { buildCustomEmail } from "@/server/auth/emailTemplates";
import { consumeAll, createRateLimiter } from "@/server/auth/rateLimit";
import {
  createToken,
  getIdentifier,
  TOKEN_PURPOSES,
} from "@/server/auth/tokens";
import {
  article_comment_likes,
  article_comments,
  comment_likes,
  comments,
  events,
  recipe_bookmarks,
  recipe_ratings,
  recipes,
  users,
  verificationTokens,
} from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

import { staleUnverifiedUsers } from "./unverifiedUsers";

// Length of the users.preferences varchar column
const PREFERENCES_MAX_LENGTH = 512;

const sortableColumns = {
  name: users.name,
  email: users.email,
  role: users.role,
  emailVerified: users.emailVerified,
  createdAt: users.createdAt,
  updatedAt: users.updatedAt,
};

const customEmailsByEditor = createRateLimiter({
  name: "customEmailByEditor",
  limit: 20,
  windowMs: 60 * 60 * 1000,
});

const getTargetUser = async (tx: Database | Transaction, id: string) => {
  const [user] = await tx
    .select({ id: users.id, role: users.role, email: users.email })
    .from(users)
    .where(eq(users.id, id));

  if (!user) {
    throw new TRPCError({ code: "NOT_FOUND", message: "User not found." });
  }

  return user;
};

const assertNotLastEditor = async (tx: Transaction, id: string) => {
  const editors = await tx
    .select({ id: users.id })
    .from(users)
    .where(inArray(users.role, ["editor", "admin"]))
    .for("update");

  if (!editors.some((editor) => editor.id !== id)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "At least one editor must remain.",
    });
  }
};

/** Deletes the users and everything tied to them. Returns slugs of recipes they rated. */
const deleteUserData = async (
  tx: Transaction,
  targets: { id: string; email: string }[],
) => {
  if (!targets.length) return [];
  const ids = targets.map((user) => user.id);

  const ratedRecipes = await tx
    .selectDistinct({ slug: recipes.slug })
    .from(recipe_ratings)
    .innerJoin(recipes, eq(recipes.id, recipe_ratings.recipeId))
    .where(inArray(recipe_ratings.userId, ids));

  const userCommentIds = tx
    .select({ id: comments.id })
    .from(comments)
    .where(inArray(comments.userId, ids));
  const userArticleCommentIds = tx
    .select({ id: article_comments.id })
    .from(article_comments)
    .where(inArray(article_comments.userId, ids));

  await tx
    .delete(comment_likes)
    .where(
      or(
        inArray(comment_likes.userId, ids),
        inArray(comment_likes.commentId, userCommentIds),
      ),
    );
  await tx
    .delete(article_comment_likes)
    .where(
      or(
        inArray(article_comment_likes.userId, ids),
        inArray(article_comment_likes.articleCommentId, userArticleCommentIds),
      ),
    );
  await tx.delete(comments).where(inArray(comments.userId, ids));
  await tx
    .delete(article_comments)
    .where(inArray(article_comments.userId, ids));
  await tx.delete(recipe_ratings).where(inArray(recipe_ratings.userId, ids));
  await tx
    .delete(recipe_bookmarks)
    .where(inArray(recipe_bookmarks.userId, ids));
  await tx
    .update(events)
    .set({ userId: null })
    .where(inArray(events.userId, ids));
  await tx.delete(verificationTokens).where(
    inArray(
      verificationTokens.identifier,
      targets.flatMap(({ email }) =>
        TOKEN_PURPOSES.map((purpose) => getIdentifier(purpose, email)),
      ),
    ),
  );
  await tx.delete(users).where(inArray(users.id, ids));

  return ratedRecipes.map(({ slug }) => slug);
};

export const authorizedUserRouter = createTRPCRouter({
  getUsers: authorizedProcedure
    .input(
      z.object({
        query: z.string().optional(),
        verified: z.boolean().optional(),
        ...orderInput,
        ...pageInput,
      }),
    )
    .query(async ({ ctx, input }) => {
      const where = and(
        input.query
          ? or(
              ilike(users.name, `%${input.query}%`),
              ilike(users.email, `%${input.query}%`),
            )
          : undefined,
        input.verified === undefined
          ? undefined
          : input.verified
            ? or(isNotNull(users.emailVerified), isNull(users.password))
            : and(isNull(users.emailVerified), isNotNull(users.password)),
      );

      const sortColumn =
        sortableColumns[input.orderBy as keyof typeof sortableColumns] ??
        users.createdAt;

      const [results, totalResults] = await Promise.all([
        ctx.db
          .select({ id: users.id, ...sortableColumns })
          .from(users)
          .where(where)
          .orderBy(direction(sortColumn, input.orderDir), asc(users.id))
          .offset((input.page - 1) * input.limit)
          .limit(input.limit),
        ctx.db.select({ total: countAll }).from(users).where(where),
      ]);

      return {
        results,
        pagination: toPagination(
          totalResults[0]?.total ?? 0,
          input.page,
          input.limit,
        ),
      };
    }),

  getCurrentUser: authorizedProcedure.query(({ ctx }) => {
    return ctx.db.query.users.findFirst({
      columns: {
        id: true,
        email: true,
        name: true,
        role: true,
        preferences: true,
      },
      where: (users, { eq }) => eq(users.id, ctx.user.id),
    });
  }),

  updateUserPreferences: authorizedProcedure
    .input(
      z
        .record(
          z.string().max(64),
          z.union([z.string().max(256), z.number(), z.boolean(), z.null()]),
        )
        .refine(
          // Leaves room for the other keys stored alongside (the digest opt-in)
          (dashboard) =>
            JSON.stringify({ dashboard, digest: true }).length <=
            PREFERENCES_MAX_LENGTH,
          "Preferences are too large",
        ),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(users)
        .set({
          preferences: sql`jsonb_set(coalesce(${users.preferences}, '{}')::jsonb, '{dashboard}', ${JSON.stringify(input)}::jsonb)::text`,
        })
        .where(eq(users.id, ctx.user.id));
    }),

  setUserRole: authorizedProcedure
    .input(
      z.object({ id: z.string().min(1), role: z.enum(["viewer", "editor"]) }),
    )
    .mutation(async ({ ctx, input }) => {
      if (input.id === ctx.user.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You can't change your own role.",
        });
      }

      await ctx.db.transaction(async (tx) => {
        const user = await getTargetUser(tx, input.id);

        if (user.role === input.role) return;
        if (isStaff(user.role)) await assertNotLastEditor(tx, input.id);

        await tx
          .update(users)
          .set({ role: input.role, updatedAt: new Date() })
          .where(eq(users.id, input.id));
      });
    }),

  // Takes a user id, never an address, so the dashboard can't relay mail to arbitrary inboxes
  sendEmail: authorizedProcedure
    .input(userEmailFormSchema.extend({ id: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      const user = await getTargetUser(ctx.db, input.id);

      const result = await consumeAll([[customEmailsByEditor, ctx.user.id]]);
      if (!result.allowed) {
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: tooManyAttemptsMessage(result.retryAfterMs),
        });
      }

      await sendEmail({
        type: "custom",
        to: user.email,
        ...buildCustomEmail(input.subject, input.body),
      });
    }),

  deleteUser: authorizedProcedure
    .input(z.string().min(1))
    .mutation(async ({ ctx, input: id }) => {
      if (id === ctx.user.id) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You can't delete your own account.",
        });
      }

      const ratedRecipeSlugs = await ctx.db.transaction(async (tx) => {
        const user = await getTargetUser(tx, id);

        if (isStaff(user.role)) await assertNotLastEditor(tx, id);

        return deleteUserData(tx, [user]);
      });

      // The user's ratings are gone, which changes cached recipe ratings.
      revalidateContent(...recipeCacheTags(ratedRecipeSlugs));
    }),

  resendVerification: authorizedProcedure
    .input(z.string().min(1))
    .mutation(async ({ ctx, input: id }) => {
      const user = await ctx.db.query.users.findFirst({
        columns: { email: true, password: true, emailVerified: true },
        where: (users, { eq }) => eq(users.id, id),
      });

      if (!user) {
        throw new TRPCError({ code: "NOT_FOUND", message: "User not found." });
      }
      // Same condition as the public resend: OAuth-only accounts can't verify by email
      if (user.emailVerified || !user.password) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "This user doesn't need email verification.",
        });
      }

      const limit = await limitEmailRequest(
        getClientIp(ctx.headers),
        user.email,
      );
      if (!limit.allowed) {
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: tooManyAttemptsMessage(limit.retryAfterMs),
        });
      }

      const token = await createToken("verify-email", user.email);
      if (!token) {
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: "A verification email was just sent. Try again in a minute.",
        });
      }
      await sendVerificationEmail(user.email, token);
    }),

  deleteStaleUnverified: authorizedProcedure
    .input(z.object({ olderThanDays: z.number().int().min(1).max(3650) }))
    .mutation(async ({ ctx, input }) => {
      const result = await ctx.db.transaction(async (tx) => {
        const stale = await tx
          .select({ id: users.id, email: users.email })
          .from(users)
          .where(staleUnverifiedUsers(input.olderThanDays))
          .for("update");

        const slugs = new Set<string>();
        // Batched so the IN lists stay well under Postgres's 65535-parameter limit.
        for (let i = 0; i < stale.length; i += 1000)
          for (const slug of await deleteUserData(tx, stale.slice(i, i + 1000)))
            slugs.add(slug);
        return { slugs: [...slugs], count: stale.length };
      });

      revalidateContent(...recipeCacheTags(result.slugs));
      return { deleted: result.count };
    }),
});
