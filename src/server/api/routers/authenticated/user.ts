import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { authenticatedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { users } from "@/server/db/schema";
import { digestPreference, isSubscribed } from "@/server/newsletter/digest";

export const authenticatedUserRouter = createTRPCRouter({
  isSubscribedToDigest: authenticatedProcedure.query(async ({ ctx }) => {
    const count = await ctx.db.$count(
      users,
      and(eq(users.id, ctx.user.id), isSubscribed),
    );
    return count > 0;
  }),

  setDigestSubscription: authenticatedProcedure
    .input(z.boolean())
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(users)
        .set({ preferences: digestPreference(input) })
        .where(eq(users.id, ctx.user.id));
    }),
});
