import { and, asc, eq, isNotNull } from "drizzle-orm";
import { z } from "zod";

import { publicProcedure } from "@/server/api/trpc";
import type { categories, cuisines } from "@/server/db/schema";

/** Read procedures that categories and cuisines share; drafts stay hidden. */
export const publicTaxonomyProcedures = (
  table: typeof categories | typeof cuisines,
) => ({
  list: publicProcedure.query(({ ctx }) =>
    ctx.db
      .select()
      .from(table)
      .where(isNotNull(table.publishedAt))
      .orderBy(asc(table.name)),
  ),

  slugs: publicProcedure.query(({ ctx }) =>
    ctx.db
      .select({ slug: table.slug })
      .from(table)
      .where(isNotNull(table.publishedAt)),
  ),

  bySlug: publicProcedure.input(z.string()).query(async ({ ctx, input }) => {
    const [item] = await ctx.db
      .select()
      .from(table)
      .where(and(eq(table.slug, input), isNotNull(table.publishedAt)))
      .limit(1);

    return item;
  }),
});
