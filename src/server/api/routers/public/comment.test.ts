import { expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

import { createCaller } from "@/server/api/root";

// Newest first, like the queries
const parents = [
  { id: 2, parentId: null, user: { id: "u2", name: null, role: "admin" } },
  {
    id: 1,
    parentId: null,
    user: { id: "u1", name: "Ann", avatar: "🍕", role: "viewer" },
  },
];
const replies = [
  { id: 5, parentId: 1, user: { id: "u1", name: "Ann", role: "viewer" } },
  { id: 4, parentId: 2, user: { id: "u3", name: "Eve", role: "editor" } },
  { id: 3, parentId: 1, user: { id: "u4", name: "Olaf", role: "owner" } },
];

const getComments = (viewerId?: string) => {
  const results = [parents, replies];
  const chain: object = new Proxy(
    {},
    {
      get: (_, method) =>
        method === "limit" ? async () => [...results.shift()!] : () => chain,
    },
  );
  return createCaller({
    db: chain,
    getSession: async () => (viewerId ? { user: { id: viewerId } } : null),
    headers: new Headers(),
  } as never).public.comment.getCommentsByRecipeId({ recipeId: 1 });
};

it("only returns the viewer's own user id with comments", async () => {
  const ids = async (viewerId?: string) =>
    (await getComments(viewerId)).map(({ user, replies }) => [
      user?.id,
      ...replies.map((reply) => reply.user?.id),
    ]);

  expect(await ids()).toEqual([
    [null, null],
    [null, null, null],
  ]);
  expect(await ids("u1")).toEqual([
    [null, null],
    ["u1", null, "u1"],
  ]);
});

it("nests replies under their parent, oldest first", async () => {
  const comments = await getComments();
  expect(
    comments.map(({ id, replies }) => [id, replies.map((r) => r.id)]),
  ).toEqual([
    [2, [4]],
    [1, [3, 5]],
  ]);
});

it("marks staff replies without exposing roles", async () => {
  const comments = await getComments();
  expect(comments.map(({ isTeam }) => isTeam)).toEqual([false, false]);
  expect(comments[0]?.replies.map(({ isTeam }) => isTeam)).toEqual([true]);
  expect(comments[1]?.replies.map(({ isTeam }) => isTeam)).toEqual([
    true,
    false,
  ]);
  expect(JSON.stringify(comments)).not.toContain("role");
});

it("returns each author's avatar", async () => {
  const comments = await getComments();
  expect(comments[1]?.user).toEqual({ id: null, name: "Ann", avatar: "🍕" });
});
