import { createTRPCHandler } from "@/server/api/handler";
import { queryRouter } from "@/server/api/root";

// Bounds how long a hung request holds an instance; newsletter sends run on /api/trpc-send instead
export const maxDuration = 15;

const handler = createTRPCHandler("/api/trpc", queryRouter);

export { handler as GET, handler as POST };
