import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";

import { ProfileSchema } from "@/lib/definitions";
import { enforceRateLimit, engagementLimits } from "@/server/api/engagement";
import { authenticatedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { users } from "@/server/db/schema";
import {
  digestPreference,
  isSubscribed,
  preferences,
} from "@/server/newsletter/digest";
import { revalidateComments } from "@/server/revalidate";

export const authenticatedUserRouter = createTRPCRouter({
  updateProfile: authenticatedProcedure
    .input(ProfileSchema)
    .mutation(async ({ ctx, input }) => {
      await enforceRateLimit(engagementLimits.profileEdits, ctx.user.id);
      const changed = await ctx.db
        .update(users)
        .set({ ...input, updatedAt: new Date() })
        .where(
          and(
            eq(users.id, ctx.user.id),
            sql`(${users.name}, ${users.avatar}) IS DISTINCT FROM (${input.name}, ${input.avatar})`,
          ),
        )
        .returning({ id: users.id });
      // The cached recent comments hold their authors' names and avatars
      if (changed.length) revalidateComments();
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

  setUnits: authenticatedProcedure
    .input(z.enum(["metric", "us"]))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(users)
        .set({
          preferences: sql`jsonb_set(${preferences}, '{units}', to_jsonb(${input}::text))::text`,
        })
        .where(eq(users.id, ctx.user.id));
    }),
});
