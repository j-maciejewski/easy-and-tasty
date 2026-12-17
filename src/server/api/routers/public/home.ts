import { getHomeSections } from "@/server/api/helpers";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const publicHomeRouter = createTRPCRouter({
  getSections: publicProcedure.query(({ ctx }) => getHomeSections(ctx.db)),
});
