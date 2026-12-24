import type { AnyTRPCRouter } from "@trpc/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { getHTTPStatusCodeFromError } from "@trpc/server/http";
import type { NextRequest } from "next/server";

import { MAX_BATCH_SIZE } from "@/constants/site";
import { env } from "@/env";
import { createTRPCContext } from "@/server/api/trpc";

export const createTRPCHandler =
  (endpoint: string, router: AnyTRPCRouter) => (req: NextRequest) =>
    fetchRequestHandler({
      endpoint,
      req,
      router,
      maxBatchSize: MAX_BATCH_SIZE,
      // Lets queries that name what a reader avoids stay out of the URL, see trpc/react.tsx
      allowMethodOverride: true,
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
