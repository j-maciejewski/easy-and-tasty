import { TRPCError } from "@trpc/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import {
  assertCommentOnPublished,
  assertPublished,
  assertReplyParent,
  enforceRateLimit,
  engagementLimits,
} from "@/server/api/engagement";
import { commentSources, type Database, idInput } from "@/server/api/helpers";
import { authenticatedProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  article_comment_likes,
  article_comments,
  comment_likes,
  comments,
} from "@/server/db/schema";
import { revalidateComments } from "@/server/revalidate";

const commentText = z.string().trim().min(1).max(256);

/** Edit, delete and (un)like procedures that recipe and article comments share. */
const commentProcedures = (
  type: keyof typeof commentSources,
  insertLike: (db: Database, commentId: number, userId: string) => unknown,
) => {
  const source = commentSources[type];
  const ownComment = (commentId: number, userId: string) =>
    and(eq(source.comments.id, commentId), eq(source.comments.userId, userId));

  return {
    edit: authenticatedProcedure
      .input(z.object({ commentId: idInput, text: commentText }))
      .mutation(async ({ ctx, input }) => {
        await enforceRateLimit(engagementLimits.commentEdits, ctx.user.id);
        const updated = await ctx.db
          .update(source.comments)
          .set({ text: input.text, updatedAt: new Date() })
          .where(ownComment(input.commentId, ctx.user.id))
          .returning({ id: source.comments.id });

        if (type === "recipe" && updated.length) revalidateComments();
      }),

    delete: authenticatedProcedure
      .input(idInput)
      .mutation(async ({ ctx, input: commentId }) => {
        await enforceRateLimit(engagementLimits.commentEdits, ctx.user.id);
        await ctx.db.transaction(async (tx) => {
          const [comment] = await tx
            .select({ id: source.comments.id })
            .from(source.comments)
            .where(ownComment(commentId, ctx.user.id));

          if (!comment) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Comment not found",
            });
          }

          await tx
            .delete(source.likes)
            .where(eq(source.likeCommentId, comment.id));

          await tx
            .delete(source.comments)
            .where(ownComment(commentId, ctx.user.id));
        });

        if (type === "recipe") revalidateComments();
      }),

    like: authenticatedProcedure
      .input(idInput)
      .mutation(async ({ ctx, input: commentId }) => {
        await assertCommentOnPublished(ctx.db, type, commentId);
        await enforceRateLimit(engagementLimits.toggles, ctx.user.id);
        await insertLike(ctx.db, commentId, ctx.user.id);
      }),

    unlike: authenticatedProcedure
      .input(idInput)
      .mutation(async ({ ctx, input: commentId }) => {
        await enforceRateLimit(engagementLimits.toggles, ctx.user.id);
        await ctx.db
          .delete(source.likes)
          .where(
            and(
              eq(source.likeCommentId, commentId),
              eq(source.likes.userId, ctx.user.id),
            ),
          );
      }),
  };
};

const recipe = commentProcedures("recipe", (db, commentId, userId) =>
  db.insert(comment_likes).values({ commentId, userId }).onConflictDoNothing(),
);

const article = commentProcedures("article", (db, commentId, userId) =>
  db
    .insert(article_comment_likes)
    .values({ articleCommentId: commentId, userId })
    .onConflictDoNothing(),
);

export const authenticatedCommentRouter = createTRPCRouter({
  addComment: authenticatedProcedure
    .input(
      z.object({
        text: commentText,
        recipeId: idInput,
        parentId: idInput.optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await assertPublished(ctx.db, "recipe", input.recipeId);
      if (input.parentId) {
        await assertReplyParent(
          ctx.db,
          "recipe",
          input.parentId,
          input.recipeId,
        );
      }
      await enforceRateLimit(engagementLimits.comments, ctx.user.id);
      await ctx.db.insert(comments).values({
        text: input.text,
        recipeId: input.recipeId,
        parentId: input.parentId,
        userId: ctx.user.id,
      });
    }),

  editComment: recipe.edit,
  deleteComment: recipe.delete,
  likeComment: recipe.like,
  unlikeComment: recipe.unlike,

  addArticleComment: authenticatedProcedure
    .input(
      z.object({
        text: commentText,
        articleId: idInput,
        parentId: idInput.optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await assertPublished(ctx.db, "article", input.articleId);
      if (input.parentId) {
        await assertReplyParent(
          ctx.db,
          "article",
          input.parentId,
          input.articleId,
        );
      }
      await enforceRateLimit(engagementLimits.comments, ctx.user.id);
      await ctx.db.insert(article_comments).values({
        text: input.text,
        articleId: input.articleId,
        parentId: input.parentId,
        userId: ctx.user.id,
      });
    }),

  editArticleComment: article.edit,
  deleteArticleComment: article.delete,
  likeArticleComment: article.like,
  unlikeArticleComment: article.unlike,
});
