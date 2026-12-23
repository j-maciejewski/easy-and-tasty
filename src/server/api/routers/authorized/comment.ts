import { desc, eq, ilike, inArray, or, type SQL, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { z } from "zod";

import {
  commentSources,
  containsPattern,
  countAll,
  type Database,
  direction,
  idsInput,
  orderInput,
  pageInput,
  toPagination,
} from "@/server/api/helpers";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { users } from "@/server/db/schema";
import { revalidateComments } from "@/server/revalidate";

const commentTypeSchema = z.enum(["recipe", "article"]);

const deleteWhere = async (
  db: Database,
  type: z.infer<typeof commentTypeSchema>,
  where: (source: (typeof commentSources)[typeof type]) => SQL,
) => {
  const source = commentSources[type];

  const count = await db.transaction(async (tx) => {
    await tx
      .delete(source.likes)
      .where(
        inArray(
          source.likeCommentId,
          tx
            .select({ id: source.comments.id })
            .from(source.comments)
            .where(where(source)),
        ),
      );

    const deleted = await tx
      .delete(source.comments)
      .where(where(source))
      .returning({ id: source.comments.id });

    return deleted.length;
  });

  if (type === "recipe" && count > 0) revalidateComments();
  return { count };
};

export const authorizedCommentRouter = createTRPCRouter({
  getComments: authorizedProcedure
    .input(
      z.object({
        type: commentTypeSchema,
        query: z.string().optional(),
        ...orderInput,
        ...pageInput,
      }),
    )
    .query(async ({ ctx, input }) => {
      const source = commentSources[input.type];
      const parent = alias(source.comments, "parent");
      const parentAuthor = alias(users, "parent_author");
      const reply = alias(source.comments, "reply");

      // Every branch filters the comments table, so Postgres can BitmapOr the
      // text trigram index with the target and user indexes; an OR across the
      // joined tables is only checked after the joins, on every row.
      // `= any(array(…))` rather than `in (…)`: a subquery IN can't drive an
      // index scan (200k comments: 104 ms → 1–28 ms).
      const pattern = containsPattern(input.query ?? "");
      const where = input.query
        ? or(
            ilike(source.comments.text, pattern),
            sql`${source.targetId} = any(array(${ctx.db
              .select({ id: source.target.id })
              .from(source.target)
              .where(ilike(source.target.title, pattern))}))`,
            sql`${source.comments.userId} = any(array(${ctx.db
              .select({ id: users.id })
              .from(users)
              .where(ilike(users.name, pattern))}))`,
          )
        : undefined;

      const likesCount = sql<number>`CAST(COUNT(${source.likes.id}) as int)`;

      const sortableColumns = {
        createdAt: source.comments.createdAt,
        text: source.comments.text,
        target: source.target.title,
        author: users.name,
        likes: likesCount,
      };
      const sortColumn =
        sortableColumns[input.orderBy as keyof typeof sortableColumns] ??
        source.comments.createdAt;

      const [results, totalResults] = await Promise.all([
        ctx.db
          .select({
            id: source.comments.id,
            text: source.comments.text,
            createdAt: source.comments.createdAt,
            likes: likesCount,
            target: {
              id: source.target.id,
              title: source.target.title,
              slug: source.target.slug,
            },
            user: {
              id: users.id,
              name: users.name,
            },
            parent: { id: parent.id, text: parent.text },
            parentAuthor: parentAuthor.name,
            repliesCount: sql<number>`(${ctx.db.select({ count: countAll }).from(reply).where(eq(reply.parentId, source.comments.id))})`,
          })
          .from(source.comments)
          .innerJoin(source.target, eq(source.targetId, source.target.id))
          .innerJoin(users, eq(source.comments.userId, users.id))
          .leftJoin(parent, eq(parent.id, source.comments.parentId))
          .leftJoin(parentAuthor, eq(parentAuthor.id, parent.userId))
          .leftJoin(source.likes, eq(source.likeCommentId, source.comments.id))
          .where(where)
          .groupBy(
            source.comments.id,
            source.target.id,
            users.id,
            parent.id,
            parentAuthor.id,
          )
          .orderBy(
            direction(sortColumn, input.orderDir),
            desc(source.comments.id),
          )
          .offset((input.page - 1) * input.limit)
          .limit(input.limit),
        ctx.db.$count(source.comments, where),
      ]);

      return {
        results,
        pagination: toPagination(totalResults, input.page, input.limit),
      };
    }),

  deleteComments: authorizedProcedure
    .input(
      z.object({
        type: commentTypeSchema,
        ids: idsInput,
      }),
    )
    .mutation(({ ctx, input }) =>
      deleteWhere(ctx.db, input.type, (source) =>
        inArray(source.comments.id, input.ids),
      ),
    ),

  deleteCommentsByUser: authorizedProcedure
    .input(
      z.object({
        type: commentTypeSchema,
        userId: z.string().min(1),
      }),
    )
    .mutation(({ ctx, input }) =>
      deleteWhere(ctx.db, input.type, (source) =>
        eq(source.comments.userId, input.userId),
      ),
    ),
});
