import { TRPCClientError } from "@trpc/client";
import { toast } from "sonner";
import { describe, expect, it, vi } from "vitest";

import { runAction } from "./runAction";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

const fail = (code: string, message: string) => () =>
  Promise.reject(
    Object.assign(new TRPCClientError(message), { data: { code } }),
  );

describe("runAction", () => {
  it("shows the server message for user-facing codes", async () => {
    await runAction(fail("CONFLICT", "Slug taken"), "ok", "Failed");
    expect(toast.error).toHaveBeenLastCalledWith("Slug taken");
  });

  it("falls back for other errors", async () => {
    await runAction(fail("BAD_REQUEST", '[{"code":"x"}]'), "ok", "Failed");
    expect(toast.error).toHaveBeenLastCalledWith("Failed");
    await runAction(() => Promise.reject(new Error("boom")), "ok", "Failed");
    expect(toast.error).toHaveBeenLastCalledWith("Failed");
  });
});
