import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

const { consumeAll } = vi.hoisted(() => ({ consumeAll: vi.fn() }));
vi.mock("@/server/auth/rateLimit", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  consumeAll,
}));

import { createCaller } from "@/server/api/root";

const execute = vi.fn();
const { track } = createCaller({
  db: { execute },
  getSession: async () => null,
  headers: new Headers({ "user-agent": "Firefox", "x-real-ip": "192.0.2.1" }),
} as never).public.event;

const search = (term: string, resultCount = 1) =>
  track({ type: "search", term, resultCount });

describe("event.track", () => {
  beforeEach(() => {
    const seen = new Set<string>();
    execute.mockReset();
    consumeAll.mockReset().mockImplementation(async (checks) => {
      const key = checks[1][1];
      const allowed = !seen.has(key);
      seen.add(key);
      return { allowed };
    });
  });

  it("stores parallel repeats once, whatever the result count", async () => {
    await Promise.all([search("soup"), search(" Soup "), search("soup", 9)]);

    expect(execute).toHaveBeenCalledTimes(1);
  });

  it("keeps different events apart", async () => {
    await search("soup");
    await search("stew");

    expect(execute).toHaveBeenCalledTimes(2);
  });
});
