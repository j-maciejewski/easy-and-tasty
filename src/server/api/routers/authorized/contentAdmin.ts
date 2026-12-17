import { eq, inArray, type SQL } from "drizzle-orm";
import { z } from "zod";

import {
  bulkPublishWhere,
  type Database,
  getPreviewLink,
  idsInput,
  keepPublishedAt,
  type Transaction,
} from "@/server/api/helpers";
import { authorizedProcedure } from "@/server/api/trpc";
import type { articles, recipes } from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

/**
 * Publishing, preview and delete procedures that recipes and articles share.
 * Every mutation expires the cache tags of the slugs it touched.
 */
export const contentAdminProcedures = ({
  type,
  table,
  cacheTags,
  deleteWithRelations,
}: {
  type: "recipe" | "article";
  table: typeof recipes | typeof articles;
  cacheTags: (slugs: string[]) => string[];
  deleteWithRelations: (tx: Transaction, ids: number[]) => Promise<void>;
}) => {
  const getSlugs = async (database: Database, ids: number[]) =>
    (
      await database
        .select({ slug: table.slug })
        .from(table)
        .where(inArray(table.id, ids))
    ).map(({ slug }) => slug);

  const setPublishedAt = async (
    database: Database,
    publishedAt: Date | SQL | null,
    where: SQL | undefined,
  ) => {
    const updated = await database
      .update(table)
      .set({ publishedAt })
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

    getPreviewLink: authorizedProcedure
      .input(z.object({ id: z.number().int().positive() }))
      .query(async ({ ctx, input }) => {
        const [item] = await ctx.db
          .select({ slug: table.slug })
          .from(table)
          .where(eq(table.id, input.id));

        return getPreviewLink(type, input.id, item);
      }),

    publish: authorizedProcedure
      .input(z.number().positive())
      .mutation(({ ctx, input }) =>
        setPublishedAt(
          ctx.db,
          keepPublishedAt(table.publishedAt),
          eq(table.id, input),
        ),
      ),

    unpublish: authorizedProcedure
      .input(z.number().positive())
      .mutation(({ ctx, input }) =>
        setPublishedAt(ctx.db, null, eq(table.id, input)),
      ),

    delete: authorizedProcedure
      .input(z.number().positive())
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
