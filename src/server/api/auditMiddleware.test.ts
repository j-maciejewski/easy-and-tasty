import { TRPCError } from "@trpc/server";
import type { Session } from "next-auth";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));

import {
  authorizedProcedure,
  createCallerFactory,
  createTRPCRouter,
} from "@/server/api/trpc";

const router = createTRPCRouter({
  recipe: createTRPCRouter({
    publishRecipe: authorizedProcedure
      .input(z.number())
      .mutation(() => undefined),
    addRecipe: authorizedProcedure
      .input(z.object({ title: z.string(), content: z.string() }))
      .mutation(() => ({ id: 42 })),
    failing: authorizedProcedure.mutation(() => {
      throw new TRPCError({ code: "CONFLICT" });
    }),
    getRecipe: authorizedProcedure.input(z.number()).query(() => "recipe"),
  }),
});

const setup = (insertResult: Promise<unknown> = Promise.resolve()) => {
  const values = vi.fn(() => insertResult);
  const db = { insert: vi.fn(() => ({ values })) };
  const caller = createCallerFactory(router)({
    db,
    getSession: async () =>
      ({
        user: { id: "editor-1", role: "editor" },
        expires: "2999-01-01T00:00:00.000Z",
      }) as Session,
    headers: new Headers(),
  } as never);
  return { caller, db, values };
};

describe("audit log middleware", () => {
  it("records successful mutations with the editor, entity and summary", async () => {
    const { caller, values } = setup();

    await caller.recipe.publishRecipe(7);
    await caller.recipe.addRecipe({ title: "Soup", content: "secret body" });

    expect(values.mock.calls).toEqual([
      [
        {
          action: "recipe.publishRecipe",
          entityType: "recipe",
          entityId: "7",
          summary: null,
          userId: "editor-1",
        },
      ],
      [
        {
          action: "recipe.addRecipe",
          entityType: "recipe",
          entityId: "42",
          summary: { title: "Soup" },
          userId: "editor-1",
        },
      ],
    ]);
  });

  it("skips queries and failed mutations", async () => {
    const { caller, db } = setup();

    await caller.recipe.getRecipe(1);
    await expect(caller.recipe.failing()).rejects.toThrow();

    expect(db.insert).not.toHaveBeenCalled();
  });

  it("doesn't fail the mutation when the audit insert fails", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const { caller, values } = setup(Promise.reject(new Error("db down")));

    await expect(
      caller.recipe.addRecipe({ title: "Soup", content: "body" }),
    ).resolves.toEqual({ id: 42 });

    expect(values).toHaveBeenCalledOnce();
    expect(error).toHaveBeenCalled();
    error.mockRestore();
  });
});
