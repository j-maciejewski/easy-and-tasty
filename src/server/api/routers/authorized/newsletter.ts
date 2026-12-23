import { TRPCError } from "@trpc/server";

import { userEmailFormSchema } from "@/constants";
import {
  adminProcedure,
  createTRPCRouter,
  ownerProcedure,
} from "@/server/api/trpc";
import {
  getDigestStatus,
  sendBroadcast,
  sendDigest,
} from "@/server/newsletter/digest";

export const authorizedNewsletterRouter = createTRPCRouter({
  getStatus: adminProcedure.query(() => getDigestStatus()),
});

export const authorizedNewsletterSendRouter = createTRPCRouter({
  send: ownerProcedure.mutation(() => sendDigest()),
  sendBroadcast: ownerProcedure
    .input(userEmailFormSchema)
    .mutation(async ({ input }) => {
      const result = await sendBroadcast(input);
      if (!result) {
        throw new TRPCError({
          code: "CONFLICT",
          message:
            "An email with this subject went out in the last 10 minutes, or another one is still being sent.",
        });
      }
      return result;
    }),
});
