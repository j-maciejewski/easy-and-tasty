import { getConfigData } from "@/server/api/helpers";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const publicNavigationRouter = createTRPCRouter({
  getNavigation: publicProcedure.query(
    async ({ ctx }) =>
      ((await getConfigData(
        ctx.db,
        "header_navigation",
      )) as HeaderNavigation) ?? [],
  ),
});
