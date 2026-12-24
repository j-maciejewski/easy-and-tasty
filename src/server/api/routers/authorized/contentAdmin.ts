import { TRPCError } from "@trpc/server";
import { eq, inArray, type SQL } from "drizzle-orm";
import { z } from "zod";

import {
  bulkPublishWhere,
  type Database,
  getPreviewLink,
  idInput,
  idsInput,
  keepPublishedAt,
  type Transaction,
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
    .input(z.object({ id: z.number().int().positive() }))
    .query(async ({ ctx, input }) => {
      const [item] = await ctx.db
        .select({ slug: table.slug })
        .from(table)
        .where(eq(table.id, input.id));

      return getPreviewLink(type, input.id, item);
    });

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
