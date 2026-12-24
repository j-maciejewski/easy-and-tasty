import {
  and,
  desc,
  eq,
  ilike,
  isNotNull,
  isNull,
  or,
  type SQL,
} from "drizzle-orm";
import { z } from "zod";

import { REPORT_STATUSES } from "@/constants/reports";
import {
  containsPattern,
  countAll,
  type Database,
  direction,
  getSortColumn,
  idInput,
  orderInput,
  pageInput,
  toPagination,
} from "@/server/api/helpers";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { recipe_reports, recipes } from "@/server/db/schema";

const sortableColumns = {
  createdAt: recipe_reports.createdAt,
  recipe: recipes.title,
  reason: recipe_reports.reason,
  status: recipe_reports.resolvedAt,
};

const setResolvedAt = async (
  db: Database,
  id: number,
  resolvedAt: Date | null,
) => {
  await db
    .update(recipe_reports)
    .set({ resolvedAt })
    .where(eq(recipe_reports.id, id));
};

export const authorizedReportRouter = createTRPCRouter({
  getReports: authorizedProcedure
    .input(
      z.object({
        query: z.string().optional(),
        status: z.enum(REPORT_STATUSES).optional(),
        ...orderInput,
        ...pageInput,
      }),
    )
    .query(async ({ ctx, input }) => {
      const pattern = containsPattern(input.query ?? "");
      const statusWhere: Record<(typeof REPORT_STATUSES)[number], SQL> = {
        open: isNull(recipe_reports.resolvedAt),
        resolved: isNotNull(recipe_reports.resolvedAt),
      };
      const where = and(
        input.status && statusWhere[input.status],
        input.query
          ? or(
              ilike(recipe_reports.message, pattern),
              ilike(recipes.title, pattern),
            )
          : undefined,
      );

      const [results, [count]] = await Promise.all([
        ctx.db
          .select({
            id: recipe_reports.id,
            reason: recipe_reports.reason,
            message: recipe_reports.message,
            createdAt: recipe_reports.createdAt,
            resolvedAt: recipe_reports.resolvedAt,
            recipe: {
              id: recipes.id,
              title: recipes.title,
              slug: recipes.slug,
              publishedAt: recipes.publishedAt,
            },
          })
          .from(recipe_reports)
          .innerJoin(recipes, eq(recipes.id, recipe_reports.recipeId))
          .where(where)
          .orderBy(
            direction(
              getSortColumn(sortableColumns, input.orderBy),
              input.orderDir,
            ),
            desc(recipe_reports.id),
          )
          .offset((input.page - 1) * input.limit)
          .limit(input.limit),
        ctx.db
          .select({ total: countAll })
          .from(recipe_reports)
          .innerJoin(recipes, eq(recipes.id, recipe_reports.recipeId))
          .where(where),
      ]);

      return {
        results,
        pagination: toPagination(count?.total ?? 0, input.page, input.limit),
      };
    }),

  getOpenCount: authorizedProcedure.query(({ ctx }) =>
    ctx.db.$count(recipe_reports, isNull(recipe_reports.resolvedAt)),
  ),

  resolveReport: authorizedProcedure
    .input(idInput)
    .mutation(({ ctx, input }) => setResolvedAt(ctx.db, input, new Date())),

  reopenReport: authorizedProcedure
    .input(idInput)
    .mutation(({ ctx, input }) => setResolvedAt(ctx.db, input, null)),

  deleteReport: authorizedProcedure
    .input(idInput)
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(recipe_reports).where(eq(recipe_reports.id, input));
    }),
});
