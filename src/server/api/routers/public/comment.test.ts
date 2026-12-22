import { expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

import { createCaller } from "@/server/api/root";

const commenterIds = async (viewerId?: string) => {
  const chain: object = new Proxy(
    {},
    {
      get: (_, method) =>
        method === "limit"
          ? async () => [
              { id: 1, user: { id: "u1", name: "Ann" } },
              { id: 2, user: { id: "u2", name: null } },
            ]
          : () => chain,
    },
  );
  const comments = await createCaller({
    db: chain,
    getSession: async () => (viewerId ? { user: { id: viewerId } } : null),
    headers: new Headers(),
  } as never).public.comment.getCommentsByRecipeId({ recipeId: 1 });
  return comments.map(({ user }) => user?.id);
};

it("only returns the viewer's own user id with comments", async () => {
  expect(await commenterIds()).toEqual([null, null]);
  expect(await commenterIds("u1")).toEqual(["u1", null]);
});
