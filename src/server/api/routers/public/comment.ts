import {
  and,
  desc,
  eq,
  inArray,
  isNotNull,
  isNull,
  type SQL,
  sql,
} from "drizzle-orm";
import type { Session } from "next-auth";
import { z } from "zod";

import { isStaff } from "@/lib/roles";
import { commentSources, type Database, idInput } from "@/server/api/helpers";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { comments, recipes, users } from "@/server/db/schema";

// Hard caps until the comment lists get pagination.
const MAX_COMMENTS = 200;
const MAX_REPLIES = 1000;

const sortInput = z.enum(["newest", "likes"]).default("newest");

// Comments are only readable while their recipe or article is published, matching the
// published checks on the comment mutations in `@/server/api/engagement`.
const getComments = async (
  ctx: { db: Database; getSession: () => Promise<Session | null> },
  type: keyof typeof commentSources,
  targetId: number,
  sort: z.infer<typeof sortInput>,
) => {
  const source = commentSources[type];
  const userId = (await ctx.getSession())?.user.id;

  // Subqueries, so only the comments left after the limit have their likes read
  const likesCount = sql<number>`CAST((SELECT COUNT(*) FROM ${source.likes} WHERE ${source.likeCommentId} = ${source.comments.id}) as int)`;

  const select = async (where: SQL, limit: number, byLikes = false) => {
    const rows = await ctx.db
      .select({
        id: source.comments.id,
        parentId: source.comments.parentId,
        text: source.comments.text,
        createdAt: source.comments.createdAt,
        updatedAt: source.comments.updatedAt,
        user: {
          id: users.id,
          name: users.name,
          role: users.role,
        },
        likesCount,
        isLikedByUser: userId
          ? sql<boolean>`EXISTS (SELECT 1 FROM ${source.likes} WHERE ${source.likeCommentId} = ${source.comments.id} AND ${source.likes.userId} = ${userId})`
          : sql<boolean>`false`,
      })
      .from(source.comments)
      .innerJoin(source.target, eq(source.target.id, source.targetId))
      .where(
        and(
          eq(source.targetId, targetId),
          isNotNull(source.target.publishedAt),
          where,
        ),
      )
      .leftJoin(users, eq(users.id, source.comments.userId))
      .orderBy(
        ...(byLikes ? [desc(likesCount)] : []),
        desc(source.comments.createdAt),
        desc(source.comments.id),
      )
      .limit(limit);

    // Readers only get their own id, which the UI uses to offer edit and delete,
    // and never a role: replies just say whether the team wrote them
    return rows.map(({ user, ...comment }) => ({
      ...comment,
      isTeam: comment.parentId !== null && isStaff(user?.role),
      user: user && {
        id: user.id === userId ? user.id : null,
        name: user.name,
      },
    }));
  };

  const parents = await select(
    isNull(source.comments.parentId),
    MAX_COMMENTS,
    sort === "likes",
  );
  if (!parents.length) return [];

  const replies = await select(
    inArray(
      source.comments.parentId,
      parents.map(({ id }) => id),
    ),
    MAX_REPLIES,
  );
  // Fetched newest first so the cap drops the oldest; shown oldest first
  replies.reverse();

  return parents.map((parent) => ({
    ...parent,
    replies: replies.filter(({ parentId }) => parentId === parent.id),
  }));
};

export const publicCommentRouter = createTRPCRouter({
  getCommentsByRecipeId: publicProcedure
    .input(z.object({ recipeId: idInput, sort: sortInput }))
    .query(({ ctx, input }) =>
      getComments(ctx, "recipe", input.recipeId, input.sort),
    ),

  getCommentsByArticleId: publicProcedure
    .input(z.object({ articleId: idInput, sort: sortInput }))
    .query(({ ctx, input }) =>
      getComments(ctx, "article", input.articleId, input.sort),
    ),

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
