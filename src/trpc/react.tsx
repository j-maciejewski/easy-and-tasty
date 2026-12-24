"use client";

import { type QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createTRPCClient,
  httpBatchStreamLink,
  loggerLink,
  routerType,
  splitLink,
} from "@trpc/client";
import type { inferRouterOutputs } from "@trpc/server";
import { createTRPCContext } from "@trpc/tanstack-react-query";
import SuperJSON from "superjson";

import { MAX_BATCH_SIZE } from "@/constants/site";
import type { AppRouter } from "@/server/api/root";

import { createQueryClient } from "./query-client";

let clientQueryClientSingleton: QueryClient | undefined;
const getQueryClient = () =>
  typeof window === "undefined"
    ? createQueryClient()
    : (clientQueryClientSingleton ??= createQueryClient());

const { TRPCProvider, useTRPC } = createTRPCContext<AppRouter>();

export { useTRPC };

export type RouterOutputs = inferRouterOutputs<AppRouter>;

const batchLink = (path: string, methodOverride?: "POST") =>
  httpBatchStreamLink({
    transformer: SuperJSON,
    maxItems: MAX_BATCH_SIZE,
    url: getBaseUrl() + path,
    methodOverride,
  });

const trpcClient = createTRPCClient({
  router: routerType<AppRouter>(),
  links: [
    loggerLink({
      enabled: (op) =>
        process.env.NODE_ENV === "development" ||
        (op.direction === "down" && op.result instanceof Error),
    }),
    splitLink({
      // Matches sendRouter in src/server/api/root.ts
      condition: (op) => op.path.startsWith("authorized.newsletter.send"),
      true: batchLink("/api/trpc-send"),
      false: splitLink({
        // Request logs keep URLs, and what a reader can't eat doesn't belong there
        condition: (op) =>
          !!(op.input as { avoid?: string[] } | undefined)?.avoid,
        true: batchLink("/api/trpc", "POST"),
        false: batchLink("/api/trpc"),
      }),
    }),
  ],
});

export function TRPCReactProvider(props: { children: React.ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
        {props.children}
      </TRPCProvider>
    </QueryClientProvider>
  );
}

function getBaseUrl() {
  if (typeof window !== "undefined") return window.location.origin;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return `http://localhost:${process.env.PORT ?? 3000}`;
}
