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
  it.each(["CONFLICT", "PRECONDITION_FAILED", "TOO_MANY_REQUESTS"])(
    "shows the server message for %s",
    async (code) => {
      await runAction(fail(code, "Server says no"), "ok", "Failed");
      expect(toast.error).toHaveBeenLastCalledWith("Server says no");
    },
  );

  it("builds the success message from the result", async () => {
    await runAction(
      () => Promise.resolve(2),
      (deleted) => `${deleted} deleted`,
      "Failed",
    );
    expect(toast.success).toHaveBeenLastCalledWith("2 deleted");
  });

  it("falls back for other errors", async () => {
    await runAction(fail("BAD_REQUEST", '[{"code":"x"}]'), "ok", "Failed");
    expect(toast.error).toHaveBeenLastCalledWith("Failed");
    await runAction(() => Promise.reject(new Error("boom")), "ok", "Failed");
    expect(toast.error).toHaveBeenLastCalledWith("Failed");
  });
});
