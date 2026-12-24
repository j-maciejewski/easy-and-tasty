import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { ProfileSchema } from "@/lib/definitions";
import { authenticatedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { users } from "@/server/db/schema";
import { digestPreference, isSubscribed } from "@/server/newsletter/digest";
import { revalidateComments } from "@/server/revalidate";

export const authenticatedUserRouter = createTRPCRouter({
  updateProfile: authenticatedProcedure
    .input(ProfileSchema)
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(users)
        .set({ ...input, updatedAt: new Date() })
        .where(eq(users.id, ctx.user.id));
      // The cached recent comments hold their authors' names
      revalidateComments();
    }),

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
