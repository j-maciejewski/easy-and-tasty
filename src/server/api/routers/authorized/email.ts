import { TRPCError } from "@trpc/server";
import { and, desc, eq, type SQL, sql } from "drizzle-orm";
import { z } from "zod";

import {
  countAll,
  direction,
  orderInput,
  pageInput,
  toPagination,
} from "@/server/api/helpers";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { tooManyAttemptsMessage } from "@/server/auth/authRateLimits";
import { getLink, sendEmail } from "@/server/auth/email";
import {
  type EmailTemplateId,
  emailTemplates,
} from "@/server/auth/emailTemplates";
import { consumeAll, createRateLimiter } from "@/server/auth/rateLimit";
import { emailLog, emailStatusEnum, emailTypeEnum } from "@/server/db/schema";
import { maskEmail, maskEmailIn } from "@/utils";

const testEmailsByUser = createRateLimiter({
  name: "testEmailByUser",
  limit: 5,
  windowMs: 15 * 60 * 1000,
});

const PREVIEW_TOKEN = "preview-token";

const buildPreview = (id: EmailTemplateId) =>
  emailTemplates[id].build(getLink(emailTemplates[id].path, PREVIEW_TOKEN));

const templateIds = Object.keys(emailTemplates) as EmailTemplateId[];

const sortableColumns = {
  type: emailLog.type,
  status: emailLog.status,
  subject: emailLog.subject,
  createdAt: emailLog.createdAt,
};

export const authorizedEmailRouter = createTRPCRouter({
  getEmails: authorizedProcedure
    .input(
      z.object({
        email: z.string().trim().max(256).optional(),
        type: z.enum(emailTypeEnum.enumValues).optional(),
        status: z.enum(emailStatusEnum.enumValues).optional(),
        ...orderInput,
        ...pageInput,
      }),
    )
    .query(async ({ ctx, input }) => {
      const filters: (SQL | undefined)[] = [
        input.email
          ? eq(sql`lower(${emailLog.recipient})`, input.email.toLowerCase())
          : undefined,
        input.type ? eq(emailLog.type, input.type) : undefined,
        input.status ? eq(emailLog.status, input.status) : undefined,
      ];
      const where = and(...filters);

      const sortColumn =
        sortableColumns[input.orderBy as keyof typeof sortableColumns] ??
        emailLog.createdAt;

      const [results, totalResults] = await Promise.all([
        ctx.db
          .select({
            id: emailLog.id,
            recipient: emailLog.recipient,
            error: emailLog.error,
            ...sortableColumns,
          })
          .from(emailLog)
          .where(where)
          .orderBy(direction(sortColumn, input.orderDir), desc(emailLog.id))
          .offset((input.page - 1) * input.limit)
          .limit(input.limit),
        ctx.db.select({ total: countAll }).from(emailLog).where(where),
      ]);

      return {
        // Addresses never leave the server unmasked; editors find a person by exact-match filter.
        results: results.map(({ recipient, error, ...row }) => ({
          ...row,
          recipient: maskEmail(recipient),
          error: error && maskEmailIn(error, recipient),
        })),
        pagination: toPagination(
          totalResults[0]?.total ?? 0,
          input.page,
          input.limit,
        ),
      };
    }),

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
      await sendEmail({
        type: "test",
        to,
        ...email,
        subject: `[Test] ${email.subject}`,
      });
      return { to };
    }),
});
