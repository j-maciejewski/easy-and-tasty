import { homeSectionsSchema } from "@/constants";
import { CACHE_TAGS } from "@/lib/cacheTags";
import { getHomeSections, setConfigData } from "@/server/api/helpers";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { revalidateContent } from "@/server/revalidate";

export const authorizedHomeRouter = createTRPCRouter({
  getSections: authorizedProcedure.query(({ ctx }) => getHomeSections(ctx.db)),

  updateSections: authorizedProcedure
    .input(homeSectionsSchema)
    .mutation(async ({ ctx, input }) => {
      const result = await setConfigData(ctx.db, "home_page", input);

      revalidateContent(CACHE_TAGS.home);

      return result;
    }),
});
