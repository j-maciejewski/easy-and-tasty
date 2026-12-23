import z from "zod";

import { CACHE_TAGS } from "@/lib/cacheTags";
import { getConfigData, setConfigData } from "@/server/api/helpers";
import { adminProcedure, createTRPCRouter } from "@/server/api/trpc";
import { revalidateContent } from "@/server/revalidate";

export const authorizedNavigationRouter = createTRPCRouter({
  getNavigation: adminProcedure.query(
    async ({ ctx }) =>
      ((await getConfigData(ctx.db, "header_navigation")) as {
        label: string;
        href?: string;
        sublinks: { label: string; href: string }[];
      }[]) ?? [],
  ),

  updateNavigation: adminProcedure
    .input(
      z.array(
        z.object({
          label: z.string(),
          href: z.string().optional(),
          sublinks: z
            .array(z.object({ label: z.string(), href: z.string() }))
            .optional(),
        }),
      ),
    )
    .mutation(async ({ ctx, input }) => {
      const result = await setConfigData(ctx.db, "header_navigation", input);

      revalidateContent(CACHE_TAGS.navigation);

      return result;
    }),
});
