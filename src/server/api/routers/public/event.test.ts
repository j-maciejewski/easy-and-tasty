import type { SQL } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

import { createCaller } from "@/server/api/root";

const execute = vi.fn<(query: SQL) => Promise<unknown>>();
const { track } = createCaller({
  db: { execute },
  getSession: async () => null,
  headers: new Headers({ "user-agent": "Firefox", "x-real-ip": "192.0.2.1" }),
} as never).public.event;

const search = (term: string, resultCount = 1) =>
  track({ type: "search", term, resultCount });

const dedupeKeys = () =>
  execute.mock.calls.map(([query]) =>
    new PgDialect()
      .sqlToQuery(query)
      .params.find((param) => String(param).startsWith("repeatedEvent:")),
  );

describe("event.track", () => {
  beforeEach(() => execute.mockReset());

  it("dedupes repeats, whatever the result count", async () => {
    await Promise.all([search("soup"), search(" Soup "), search("soup", 9)]);

    expect(new Set(dedupeKeys()).size).toBe(1);
  });

  it("keeps different events apart", async () => {
    await search("soup");
    await search("stew");

    expect(new Set(dedupeKeys()).size).toBe(2);
  });

  it("stores the event in one statement", async () => {
    await search("soup");

    expect(execute).toHaveBeenCalledTimes(1);
  });
});
