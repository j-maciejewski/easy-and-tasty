import type { NextRequest } from "next/server";
import { expect, it, vi } from "vitest";

vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

import { MAX_BATCH_SIZE } from "@/constants/site";
import { createTRPCHandler } from "@/server/api/handler";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

it("refuses a batch over the limit without running any of it", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const run = vi.fn(() => "pong");
  const handler = createTRPCHandler(
    "/api/trpc",
    createTRPCRouter({ ping: publicProcedure.query(run) }),
  );
  const send = (calls: number) =>
    handler(
      new Request(
        `http://localhost/api/trpc/${Array(calls).fill("ping")}?batch=1&input={}`,
      ) as NextRequest,
    );

  expect((await send(MAX_BATCH_SIZE + 1)).status).toBe(400);
  expect(run).not.toHaveBeenCalled();

  expect((await send(MAX_BATCH_SIZE)).status).toBe(200);
  expect(run).toHaveBeenCalledTimes(MAX_BATCH_SIZE);
});
