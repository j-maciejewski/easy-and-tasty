import "server-only";
import { createHydrationHelpers } from "@trpc/react-query/rsc";
import { cache } from "react";

import { type AppRouter, createCaller } from "@/server/api/root";
import { createTRPCContext } from "@/server/api/trpc";

import { createQueryClient } from "./query-client";

/**
 * This wraps the `createTRPCContext` helper and provides the required context for the tRPC API when
 * handling a tRPC call from a React Server Component.
 */
const createContext = cache(async () => {
  // const heads = new Headers(await headers());
  // heads.set("x-trpc-source", "rsc");

  return createTRPCContext({
    headers: new Headers(),
  });
});

export const api = createCaller(createContext);

export const getQueryClient = cache(createQueryClient);

export const { trpc, HydrateClient } = createHydrationHelpers<AppRouter>(
  api,
  getQueryClient,
);

/**
 * The key `api.<path>.useQuery(input)` uses on the client, for seeding the
 * cache with data the server has to await anyway.
 */
export const getQueryKey = (path: string, input: unknown) => [
  path.split("."),
  { ...(input !== undefined && { input }), type: "query" },
];
