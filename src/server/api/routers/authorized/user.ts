import { TRPCError } from "@trpc/server";
import { asc, eq, ilike, inArray, or } from "drizzle-orm";
import { z } from "zod";

import { recipeCacheTags } from "@/lib/cacheTags";
import {
  countAll,
  direction,
  orderInput,
  pageInput,
  type Transaction,
  toPagination,
} from "@/server/api/helpers";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { getIdentifier, TOKEN_PURPOSES } from "@/server/auth/tokens";
import {
  article_comment_likes,
  article_comments,
  comment_likes,
  comments,
  events,
  recipe_bookmarks,
  recipe_ratings,
  recipes,
  roleEnum,
  users,
  verificationTokens,
} from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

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

const getTargetUser = async (tx: Transaction, id: string) => {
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
    .where(eq(users.role, "editor"))
    .for("update");

  if (!editors.some((editor) => editor.id !== id)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "At least one editor must remain.",
    });
  }
};

export const authorizedUserRouter = createTRPCRouter({
  getUsers: authorizedProcedure
    .input(
      z.object({
        query: z.string().optional(),
        ...orderInput,
        ...pageInput,
      }),
    )
    .query(async ({ ctx, input }) => {
      const where = input.query
        ? or(
            ilike(users.name, `%${input.query}%`),
            ilike(users.email, `%${input.query}%`),
          )
        : undefined;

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
          (dashboard) =>
            JSON.stringify({ dashboard }).length <= PREFERENCES_MAX_LENGTH,
          "Preferences are too large",
        ),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(users)
        .set({ preferences: JSON.stringify({ dashboard: input }) })
        .where(eq(users.id, ctx.user.id));
    }),

  setUserRole: authorizedProcedure
    .input(
      z.object({ id: z.string().min(1), role: z.enum(roleEnum.enumValues) }),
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
        if (user.role === "editor") await assertNotLastEditor(tx, input.id);

        await tx
          .update(users)
          .set({ role: input.role, updatedAt: new Date() })
          .where(eq(users.id, input.id));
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

        if (user.role === "editor") await assertNotLastEditor(tx, id);

        const ratedRecipes = await tx
          .selectDistinct({ slug: recipes.slug })
          .from(recipe_ratings)
          .innerJoin(recipes, eq(recipes.id, recipe_ratings.recipeId))
          .where(eq(recipe_ratings.userId, id));

        const userCommentIds = tx
          .select({ id: comments.id })
          .from(comments)
          .where(eq(comments.userId, id));
        const userArticleCommentIds = tx
          .select({ id: article_comments.id })
          .from(article_comments)
          .where(eq(article_comments.userId, id));

        await tx
          .delete(comment_likes)
          .where(
            or(
              eq(comment_likes.userId, id),
              inArray(comment_likes.commentId, userCommentIds),
            ),
          );
        await tx
          .delete(article_comment_likes)
          .where(
            or(
              eq(article_comment_likes.userId, id),
              inArray(
                article_comment_likes.articleCommentId,
                userArticleCommentIds,
              ),
            ),
          );
        await tx.delete(comments).where(eq(comments.userId, id));
        await tx
          .delete(article_comments)
          .where(eq(article_comments.userId, id));
        await tx.delete(recipe_ratings).where(eq(recipe_ratings.userId, id));
        await tx
          .delete(recipe_bookmarks)
          .where(eq(recipe_bookmarks.userId, id));
        await tx
          .update(events)
          .set({ userId: null })
          .where(eq(events.userId, id));
        await tx.delete(verificationTokens).where(
          inArray(
            verificationTokens.identifier,
            TOKEN_PURPOSES.map((purpose) => getIdentifier(purpose, user.email)),
          ),
        );
        await tx.delete(users).where(eq(users.id, id));

        return ratedRecipes.map(({ slug }) => slug);
      });

      // The user's ratings are gone, which changes cached recipe ratings.
      revalidateContent(...recipeCacheTags(ratedRecipeSlugs));
    }),
});
