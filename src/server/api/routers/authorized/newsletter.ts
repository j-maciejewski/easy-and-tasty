import { TRPCError } from "@trpc/server";

import { userEmailFormSchema } from "@/constants";
import { authorizedProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  getDigestStatus,
  sendBroadcast,
  sendDigest,
} from "@/server/newsletter/digest";

export const authorizedNewsletterRouter = createTRPCRouter({
  getStatus: authorizedProcedure.query(() => getDigestStatus()),
  send: authorizedProcedure.mutation(() => sendDigest()),
  sendBroadcast: authorizedProcedure
    .input(userEmailFormSchema)
    .mutation(async ({ input }) => {
      const recipients = await sendBroadcast(input);
      if (recipients === null) {
        throw new TRPCError({
          code: "CONFLICT",
          message:
            "An email with this subject went out in the last 10 minutes, or another one is still being sent.",
        });
      }
      return { recipients };
    }),
});
