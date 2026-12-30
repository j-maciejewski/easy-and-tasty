import { and, asc, eq, isNotNull } from "drizzle-orm";

import { slugInput } from "@/server/api/helpers";
import { publicProcedure } from "@/server/api/trpc";
import type { categories, cuisines } from "@/server/db/schema";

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

  bySlug: publicProcedure.input(slugInput).query(async ({ ctx, input }) => {
    const [item] = await ctx.db
      .select()
      .from(table)
      .where(and(eq(table.slug, input), isNotNull(table.publishedAt)))
      .limit(1);

    return item;
  }),
});
