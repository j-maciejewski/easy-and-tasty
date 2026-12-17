import { desc, eq, ilike, inArray, or, type SQL, sql } from "drizzle-orm";
import { z } from "zod";

import {
  commentSources,
  type Database,
  direction,
  orderInput,
  pageInput,
  toPagination,
} from "@/server/api/helpers";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { users } from "@/server/db/schema";

const commentTypeSchema = z.enum(["recipe", "article"]);

const deleteWhere = (
  db: Database,
  type: z.infer<typeof commentTypeSchema>,
  where: (source: (typeof commentSources)[typeof type]) => SQL,
) => {
  const source = commentSources[type];

  return db.transaction(async (tx) => {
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

    return { count: deleted.length };
  });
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

      const where = input.query
        ? or(
            ilike(source.comments.text, `%${input.query}%`),
            ilike(source.target.title, `%${input.query}%`),
            ilike(users.name, `%${input.query}%`),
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
          })
          .from(source.comments)
          .innerJoin(source.target, eq(source.targetId, source.target.id))
          .innerJoin(users, eq(source.comments.userId, users.id))
          .leftJoin(source.likes, eq(source.likeCommentId, source.comments.id))
          .where(where)
          .groupBy(source.comments.id, source.target.id, users.id)
          .orderBy(
            direction(sortColumn, input.orderDir),
            desc(source.comments.id),
          )
          .offset((input.page - 1) * input.limit)
          .limit(input.limit),
        ctx.db
          .select({ total: sql<number>`CAST(COUNT(*) as int)` })
          .from(source.comments)
          .innerJoin(source.target, eq(source.targetId, source.target.id))
          .innerJoin(users, eq(source.comments.userId, users.id))
          .where(where),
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

  deleteComments: authorizedProcedure
    .input(
      z.object({
        type: commentTypeSchema,
        ids: z.number().positive().array().min(1),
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
