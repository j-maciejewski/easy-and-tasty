import { and, desc, eq, isNotNull, sql } from "drizzle-orm";
import type { Session } from "next-auth";
import { z } from "zod";

import { commentSources, type Database } from "@/server/api/helpers";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { comments, recipes, users } from "@/server/db/schema";

// Hard cap until the comment lists get pagination.
const MAX_COMMENTS = 200;

// Comments are only readable while their recipe or article is published, matching the
// published checks on the comment mutations in `@/server/api/engagement`.
const getComments = async (
  ctx: { db: Database; getSession: () => Promise<Session | null> },
  type: keyof typeof commentSources,
  targetId: number,
) => {
  const source = commentSources[type];
  const userId = (await ctx.getSession())?.user.id;

  const rows = await ctx.db
    .select({
      id: source.comments.id,
      text: source.comments.text,
      createdAt: source.comments.createdAt,
      updatedAt: source.comments.updatedAt,
      user: {
        id: users.id,
        name: users.name,
      },
      likesCount: sql<number>`CAST(COUNT(DISTINCT ${source.likes.id}) as int)`,
      isLikedByUser: userId
        ? sql<boolean>`CAST(COUNT(DISTINCT CASE WHEN ${source.likes.userId} = ${userId} THEN 1 END) as int) > 0`
        : sql<boolean>`false`,
    })
    .from(source.comments)
    .innerJoin(source.target, eq(source.target.id, source.targetId))
    .where(
      and(eq(source.targetId, targetId), isNotNull(source.target.publishedAt)),
    )
    .leftJoin(users, eq(users.id, source.comments.userId))
    .leftJoin(source.likes, eq(source.likeCommentId, source.comments.id))
    .groupBy(source.comments.id, users.id, users.name)
    .orderBy(desc(source.comments.createdAt))
    .limit(MAX_COMMENTS);

  // Readers only get their own id, which the UI uses to offer edit and delete
  return rows.map(({ user, ...comment }) => ({
    ...comment,
    user: user && { ...user, id: user.id === userId ? user.id : null },
  }));
};

export const publicCommentRouter = createTRPCRouter({
  getCommentsByRecipeId: publicProcedure
    .input(z.object({ recipeId: z.number().positive() }))
    .query(({ ctx, input }) => getComments(ctx, "recipe", input.recipeId)),

  getCommentsByArticleId: publicProcedure
    .input(z.object({ articleId: z.number().positive() }))
    .query(({ ctx, input }) => getComments(ctx, "article", input.articleId)),

  getRecentRecipeComments: publicProcedure
    .input(z.number().int().min(1).max(12))
    .query(({ ctx, input: limit }) =>
      ctx.db
        .select({
          id: comments.id,
          text: comments.text,
          createdAt: comments.createdAt,
          userName: users.name,
          recipe: {
            title: recipes.title,
            slug: recipes.slug,
            image: recipes.image,
          },
        })
        .from(comments)
        .innerJoin(recipes, eq(recipes.id, comments.recipeId))
        .leftJoin(users, eq(users.id, comments.userId))
        .where(isNotNull(recipes.publishedAt))
        .orderBy(desc(comments.createdAt))
        .limit(limit),
    ),
});
