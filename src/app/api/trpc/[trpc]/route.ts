import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { getHTTPStatusCodeFromError } from "@trpc/server/http";
import type { NextRequest } from "next/server";

import { env } from "@/env";
import { appRouter } from "@/server/api/root";
import { createTRPCContext } from "@/server/api/trpc";

// For the newsletter sends in `authorized.newsletter`. Must be a literal; keep equal to SEND_MAX_DURATION_S
export const maxDuration = 300;

const handler = (req: NextRequest) =>
  fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: () => createTRPCContext({ headers: req.headers }),
    onError: ({ path, error }) => {
      const where = `tRPC failed on ${path ?? "<no-path>"}`;
      // Client errors (CONFLICT, UNAUTHORIZED…) are expected; their stack traces are noise
      if (
        env.NODE_ENV === "development" ||
        getHTTPStatusCodeFromError(error) < 500
      ) {
        console.error(`${where}: ${error.code} ${error.message}`);
        return;
      }
      console.error(where, error);
    },
  });

export { handler as GET, handler as POST };
