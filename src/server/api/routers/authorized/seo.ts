import { z } from "zod";

import { seoFormSchema } from "@/constants";
import { CACHE_TAGS } from "@/lib/cacheTags";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { seo, staticPageTypeEnum } from "@/server/db/schema";
import { revalidateContent } from "@/server/revalidate";

export const authorizedSeoRouter = createTRPCRouter({
  getSeoConfig: authorizedProcedure.query(async ({ ctx }) => {
    const results = await ctx.db.query.seo.findMany();

    return Object.fromEntries(
      results.map(({ pageType, ...data }) => [pageType, data]),
    ) as Record<
      (typeof staticPageTypeEnum.enumValues)[number],
      Omit<typeof seo.$inferSelect, "pageType">
    >;
  }),

  updateSeoConfig: authorizedProcedure
    .input(
      seoFormSchema.extend({
        image: seoFormSchema.shape.image.optional(),
        pageType: z.enum(staticPageTypeEnum.enumValues),
      }),
    )
    .mutation(
      async ({ ctx, input: { title, description, image, pageType } }) => {
        const result = await ctx.db
          .insert(seo)
          .values({ pageType, title, description, image })
          .onConflictDoUpdate({
            target: seo.pageType,
            set: { title, description, image },
          });

        revalidateContent(CACHE_TAGS.seo);

        return result;
      },
    ),
});
