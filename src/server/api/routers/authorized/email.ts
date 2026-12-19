import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { tooManyAttemptsMessage } from "@/server/auth/authRateLimits";
import { getLink, sendEmail } from "@/server/auth/email";
import {
  type EmailTemplateId,
  emailTemplates,
} from "@/server/auth/emailTemplates";
import { consumeAll, createRateLimiter } from "@/server/auth/rateLimit";

const testEmailsByUser = createRateLimiter({
  name: "testEmailByUser",
  limit: 5,
  windowMs: 15 * 60 * 1000,
});

const PREVIEW_TOKEN = "preview-token";

const buildPreview = (id: EmailTemplateId) =>
  emailTemplates[id].build(getLink(emailTemplates[id].path, PREVIEW_TOKEN));

const templateIds = Object.keys(emailTemplates) as EmailTemplateId[];

export const authorizedEmailRouter = createTRPCRouter({
  getTemplates: authorizedProcedure.query(() =>
    templateIds.map((id) => ({
      id,
      label: emailTemplates[id].label,
      ...buildPreview(id),
    })),
  ),

  sendTest: authorizedProcedure
    .input(z.enum(templateIds as [EmailTemplateId, ...EmailTemplateId[]]))
    .mutation(async ({ ctx, input }) => {
      // Always the editor's own address, so this can't be used to email anyone else
      const to = ctx.user.email;
      if (!to) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Your account has no email address.",
        });
      }

      const result = await consumeAll([[testEmailsByUser, ctx.user.id]]);
      if (!result.allowed) {
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: tooManyAttemptsMessage(result.retryAfterMs),
        });
      }

      const email = buildPreview(input);
      await sendEmail({ to, ...email, subject: `[Test] ${email.subject}` });
      return { to };
    }),
});
