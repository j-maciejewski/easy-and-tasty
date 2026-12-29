import { beforeEach, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

const { consumeAll, revalidateComments } = vi.hoisted(() => ({
  consumeAll: vi.fn(),
  revalidateComments: vi.fn(),
}));
vi.mock("@/server/auth/rateLimit", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  consumeAll,
}));
vi.mock("@/server/revalidate", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  revalidateComments,
}));

import { createCaller } from "@/server/api/root";

/** A signed-in caller whose writes report `written` rows */
const caller = (written: { id: string }[]) => {
  const chain = {
    update: () => chain,
    set: () => chain,
    where: () => chain,
    returning: async () => written,
    transaction: vi.fn(),
  };
  return createCaller({
    db: chain,
    getSession: async () => ({ user: { id: "u1", role: "viewer" } }),
    headers: new Headers(),
  } as never).authenticated;
};

const profile = { name: "Ann", avatar: "🍕" } as const;

beforeEach(() => {
  consumeAll.mockReset().mockResolvedValue({ allowed: true });
  revalidateComments.mockReset();
});

it("expires the cached comments only when the profile changed", async () => {
  await caller([]).user.updateProfile(profile);
  expect(revalidateComments).not.toHaveBeenCalled();

  await caller([{ id: "u1" }]).user.updateProfile(profile);
  expect(revalidateComments).toHaveBeenCalledOnce();
});

it("refuses profile changes and comment deletes over the limit", async () => {
  consumeAll.mockResolvedValue({ allowed: false, retryAfterMs: 1000 });
  const { user, comment } = caller([{ id: "u1" }]);

  for (const attempt of [
    user.updateProfile(profile),
    comment.deleteComment(1),
    comment.deleteArticleComment(1),
  ])
    await expect(attempt).rejects.toMatchObject({ code: "TOO_MANY_REQUESTS" });
  expect(revalidateComments).not.toHaveBeenCalled();
});
