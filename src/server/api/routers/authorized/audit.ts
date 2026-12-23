import { and, asc, desc, eq, ilike } from "drizzle-orm";
import { z } from "zod";

import {
  containsPattern,
  countAll,
  pageInput,
  toPagination,
} from "@/server/api/helpers";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { audit_log, users } from "@/server/db/schema";

export const authorizedAuditRouter = createTRPCRouter({
  getEntries: authorizedProcedure
    .input(
      z.object({
        query: z.string().max(128).optional(),
        userId: z.string().max(128).optional(),
        entityType: z.string().max(32).optional(),
        ...pageInput,
      }),
    )
    .query(async ({ ctx, input }) => {
      const where = and(
        input.query
          ? ilike(audit_log.action, containsPattern(input.query))
          : undefined,
        input.userId ? eq(audit_log.userId, input.userId) : undefined,
        input.entityType
          ? eq(audit_log.entityType, input.entityType)
          : undefined,
      );

      const [results, [total]] = await Promise.all([
        ctx.db
          .select({
            id: audit_log.id,
            action: audit_log.action,
            entityType: audit_log.entityType,
            entityId: audit_log.entityId,
            summary: audit_log.summary,
            createdAt: audit_log.createdAt,
            user: { id: users.id, name: users.name },
          })
          .from(audit_log)
          .leftJoin(users, eq(users.id, audit_log.userId))
          .where(where)
          .orderBy(desc(audit_log.createdAt), desc(audit_log.id))
          .offset((input.page - 1) * input.limit)
          .limit(input.limit),
        ctx.db.select({ total: countAll }).from(audit_log).where(where),
      ]);

      return {
        results,
        pagination: toPagination(total?.total ?? 0, input.page, input.limit),
      };
    }),

  getUsers: authorizedProcedure.query(({ ctx }) =>
    ctx.db
      .selectDistinct({ id: users.id, name: users.name, email: users.email })
      .from(audit_log)
      .innerJoin(users, eq(users.id, audit_log.userId))
      .orderBy(asc(users.name), asc(users.id)),
  ),
});
