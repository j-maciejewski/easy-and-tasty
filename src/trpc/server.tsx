import "server-only";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import {
  createTRPCOptionsProxy,
  type TRPCQueryOptions,
} from "@trpc/tanstack-react-query";
import { cache, type ReactNode } from "react";

import { appRouter, createCaller } from "@/server/api/root";
import { createTRPCContext } from "@/server/api/trpc";

import { createQueryClient } from "./query-client";

const createContext = cache(async () =>
  createTRPCContext({ headers: new Headers() }),
);

export const api = createCaller(createContext);

export const getQueryClient = cache(createQueryClient);

export const trpc = createTRPCOptionsProxy({
  ctx: createContext,
  router: appRouter,
  queryClient: getQueryClient,
});

/** Loads a query for `HydrateClient`; on failure the client fetches it again and shows the error. */
export const prefetch = async (
  // biome-ignore lint/suspicious/noExplicitAny: accepts the options of any procedure
  options: ReturnType<TRPCQueryOptions<any>>,
) => {
  await getQueryClient()
    .query(options)
    .catch(() => undefined);
};

export const HydrateClient = ({ children }: { children: ReactNode }) => (
  <HydrationBoundary state={dehydrate(getQueryClient())}>
    {children}
  </HydrationBoundary>
);
