import { createTRPCHandler } from "@/server/api/handler";
import { sendRouter } from "@/server/api/root";

// Must be a literal; keep equal to SEND_MAX_DURATION_S
export const maxDuration = 60;

const handler = createTRPCHandler("/api/trpc-send", sendRouter);

export { handler as POST };
