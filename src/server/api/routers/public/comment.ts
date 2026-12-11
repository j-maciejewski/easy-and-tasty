import { desc, eq, sql } from "drizzle-orm";
import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import {
  article_comment_likes,
  article_comments,
  comment_likes,
  comments,
  users,
} from "@/server/db/schema";

// Hard cap until the comment lists get pagination.
const MAX_COMMENTS = 200;

export const publicCommentRouter = createTRPCRouter({
  getCommentsByRecipeId: publicProcedure
    .input(
      z.object({
        recipeId: z.number().positive(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const userId = (await ctx.getSession())?.user.id;
      return await ctx.db
        .select({
          id: comments.id,
          text: comments.text,
          createdAt: comments.createdAt,
          updatedAt: comments.updatedAt,
          user: {
            id: users.id,
            name: users.name,
          },
          likesCount: sql<number>`CAST(COUNT(DISTINCT ${comment_likes.id}) as int)`,
          isLikedByUser: userId
            ? sql<boolean>`CAST(COUNT(DISTINCT CASE WHEN ${comment_likes.userId} = ${userId} THEN 1 END) as int) > 0`
            : sql<boolean>`false`,
        })
        .from(comments)
        .where(eq(comments.recipeId, input.recipeId))
        .leftJoin(users, eq(users.id, comments.userId))
        .leftJoin(comment_likes, eq(comment_likes.commentId, comments.id))
        .groupBy(comments.id, users.id, users.name)
        .orderBy(desc(comments.createdAt))
        .limit(MAX_COMMENTS);
    }),

  getCommentsByArticleId: publicProcedure
    .input(
      z.object({
        articleId: z.number().positive(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const userId = (await ctx.getSession())?.user.id;
      return await ctx.db
        .select({
          id: article_comments.id,
          text: article_comments.text,
          createdAt: article_comments.createdAt,
          updatedAt: article_comments.updatedAt,
          user: {
            id: users.id,
            name: users.name,
          },
          likesCount: sql<number>`CAST(COUNT(DISTINCT ${article_comment_likes.id}) as int)`,
          isLikedByUser: userId
            ? sql<boolean>`CAST(COUNT(DISTINCT CASE WHEN ${article_comment_likes.userId} = ${userId} THEN 1 END) as int) > 0`
            : sql<boolean>`false`,
        })
        .from(article_comments)
        .where(eq(article_comments.articleId, input.articleId))
        .leftJoin(users, eq(users.id, article_comments.userId))
        .leftJoin(
          article_comment_likes,
          eq(article_comment_likes.articleCommentId, article_comments.id),
        )
        .groupBy(article_comments.id, users.id, users.name)
        .orderBy(desc(article_comments.createdAt))
        .limit(MAX_COMMENTS);
    }),
});
