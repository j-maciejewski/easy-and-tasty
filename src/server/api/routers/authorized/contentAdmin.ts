import { TRPCError } from "@trpc/server";
import { and, asc, eq, ilike, inArray, or, type SQL, sql } from "drizzle-orm";
import { z } from "zod";

import {
  createPreviewToken,
  getPreviewPath,
  PREVIEW_TTL_SECONDS,
} from "@/lib/preview";
import {
  bulkPublishWhere,
  containsPattern,
  type Database,
  getSortColumn,
  idInput,
  idsInput,
  keepPublishedAt,
  orderInput,
  pageInput,
  statusFilter,
  statusInput,
  type Transaction,
  toPagination,
} from "@/server/api/helpers";
import { authorizedProcedure } from "@/server/api/trpc";
import type { articles, menus, recipes } from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

type Table = typeof recipes | typeof articles | typeof menus;

export const previewLinkProcedure = (
  type: "recipe" | "article",
  table: Table,
) =>
  authorizedProcedure
    .input(z.object({ id: idInput }))
    .query(async ({ ctx, input }) => {
      const [item] = await ctx.db
        .select({ slug: table.slug })
        .from(table)
        .where(eq(table.id, input.id));

      if (!item) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: `${type === "recipe" ? "Recipe" : "Article"} not found`,
        });
      }

      return {
        url: getPreviewPath(type, createPreviewToken({ type, id: input.id })),
        expiresAt: new Date(Date.now() + PREVIEW_TTL_SECONDS * 1000),
      };
    });

/** The dashboard table of articles or menus. */
export const listProcedure = (table: typeof articles | typeof menus) => {
  const columns = {
    id: table.id,
    title: table.title,
    slug: table.slug,
    description: table.description,
    createdAt: table.createdAt,
    updatedAt: table.updatedAt,
    publishedAt: table.publishedAt,
  };
  const sortableColumns = {
    ...columns,
    title: sql`lower(${table.title})`,
    description: sql`lower(${table.description})`,
  };

  return authorizedProcedure
    .input(
      z.object({
        query: z.string().optional(),
        ...orderInput,
        ...pageInput,
        status: statusInput,
      }),
    )
    .query(async ({ ctx, input }) => {
      const pattern = containsPattern(input.query ?? "");
      const where = and(
        input.query
          ? or(
              ilike(table.title, pattern),
              ilike(table.slug, pattern),
              ilike(table.description, pattern),
            )
          : undefined,
        statusFilter(table.publishedAt, input.status),
      );
      const sortColumn = getSortColumn(sortableColumns, input.orderBy);

      const [results, total] = await Promise.all([
        ctx.db
          .select(columns)
          .from(table)
          .where(where)
          .orderBy(
            // Unset dates (e.g. drafts' publishedAt) sort last in both directions.
            input.orderDir === "desc"
              ? sql`${sortColumn} DESC NULLS LAST`
              : sql`${sortColumn} ASC NULLS LAST`,
            asc(table.id),
          )
          .offset((input.page - 1) * input.limit)
          .limit(input.limit),
        ctx.db.$count(table, where),
      ]);

      return {
        results,
        pagination: toPagination(total, input.page, input.limit),
      };
    });
};

/**
 * Publishing and delete procedures that recipes, articles and menus share.
 * Every mutation expires the cache tags of the slugs it touched.
 */
export const contentAdminProcedures = ({
  type,
  table,
  cacheTags,
  deleteWithRelations,
}: {
  type: "recipe" | "article" | "menu";
  table: Table;
  cacheTags: (slugs: string[]) => string[];
  deleteWithRelations: (tx: Transaction, ids: number[]) => Promise<void>;
}) => {
  const getSlugs = async (database: Database | Transaction, ids: number[]) =>
    (
      await database
        .select({ slug: table.slug })
        .from(table)
        .where(inArray(table.id, ids))
    ).map(({ slug }) => slug);

  /** Why an update guarded by `isUnchangedSince` matched no row. */
  const getEditError = async (database: Database | Transaction, id: number) =>
    (await getSlugs(database, [id])).length
      ? new TRPCError({
          code: "CONFLICT",
          message: `Someone else changed this ${type}, so your edits weren't saved. Copy them, then reload the page to get the latest version.`,
        })
      : new TRPCError({
          code: "NOT_FOUND",
          message: `This ${type} was deleted, so your edits weren't saved. Copy them before you leave.`,
        });

  const setPublishedAt = async (
    database: Database,
    publishedAt: Date | SQL | null,
    where: SQL | undefined,
  ) => {
    const updated = await database
      .update(table)
      // Editors that still have this item open must not overwrite the new status.
      .set({ publishedAt, updatedAt: new Date() })
      .where(where)
      .returning({ slug: table.slug });

    revalidateContent(...cacheTags(updated.map(({ slug }) => slug)));
  };

  const deleteByIds = async (database: Database, ids: number[]) => {
    const slugs = await getSlugs(database, ids);

    await database.transaction((tx) => deleteWithRelations(tx, ids));

    revalidateContent(...cacheTags(slugs));
  };

  return {
    getSlugs,
    getEditError,

    publish: authorizedProcedure
      .input(idInput)
      .mutation(({ ctx, input }) =>
        setPublishedAt(
          ctx.db,
          keepPublishedAt(table.publishedAt),
          eq(table.id, input),
        ),
      ),

    unpublish: authorizedProcedure
      .input(idInput)
      .mutation(({ ctx, input }) =>
        setPublishedAt(ctx.db, null, eq(table.id, input)),
      ),

    delete: authorizedProcedure
      .input(idInput)
      .mutation(({ ctx, input }) => deleteByIds(ctx.db, [input])),

    bulkSetPublished: authorizedProcedure
      .input(z.object({ ids: idsInput, published: z.boolean() }))
      .mutation(({ ctx, input }) =>
        setPublishedAt(
          ctx.db,
          input.published ? new Date() : null,
          bulkPublishWhere(table, input.ids, input.published),
        ),
      ),

    bulkDelete: authorizedProcedure
      .input(z.object({ ids: idsInput }))
      .mutation(({ ctx, input }) => deleteByIds(ctx.db, input.ids)),
  };
};
