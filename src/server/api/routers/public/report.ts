import { reportFormSchema } from "@/constants/formSchemas";
import { getVisitorHash } from "@/server/analytics";
import {
  assertPublished,
  enforceRateLimit,
  engagementLimits,
} from "@/server/api/engagement";
import { idInput } from "@/server/api/helpers";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { recipe_reports } from "@/server/db/schema";

export const publicReportRouter = createTRPCRouter({
  reportRecipe: publicProcedure
    .input(reportFormSchema.extend({ recipeId: idInput }))
    .mutation(async ({ ctx, input: { website, ...report } }) => {
      // Looks like a success, so bots don't learn to leave the field empty
      if (website) return;

      await enforceRateLimit(
        engagementLimits.reports,
        getVisitorHash(ctx.headers),
      );
      await assertPublished(ctx.db, "recipe", report.recipeId);
      await ctx.db.insert(recipe_reports).values(report);
    }),
});
