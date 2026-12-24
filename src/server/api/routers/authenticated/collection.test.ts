import type { Session } from "next-auth";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));
vi.mock("@/lib/auth", () => ({ authOptions: {} }));
vi.mock("@/server/db", () => ({ db: {} }));
vi.mock("@/server/auth/rateLimit", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  consumeAll: async () => ({ allowed: true }),
}));

import { createCaller } from "@/server/api/root";

/** Each select resolves to the next of `selects`; `count` is how many collections the reader has. */
const setup = ({
  selects = [],
  count = 0,
  written = [{ id: 7 }],
}: {
  selects?: unknown[][];
  count?: number;
  written?: unknown[];
}) => {
  const values = vi.fn();
  const query = (rows: unknown[]) => {
    const chain = {
      from: () => chain,
      where: () => chain,
      for: () => chain,
      set: () => chain,
      onConflictDoNothing: () => chain,
      returning: async () => rows,
      // biome-ignore lint/suspicious/noThenProperty: drizzle queries are thenables
      then: (resolve: (rows: unknown[]) => void) => resolve(rows),
    };
    return chain;
  };
  const db = {
    select: () => query(selects.shift() ?? []),
    update: () => query(written),
    delete: () => query(written),
    insert: () => ({
      values: (row: unknown) => {
        values(row);
        return query(written);
      },
    }),
    $count: async () => count,
    transaction: (run: (tx: unknown) => unknown) => run(db),
  };
  const { collection } = createCaller({
    db,
    getSession: async () =>
      ({
        user: { id: "u1", role: "viewer" },
        expires: "2999-01-01T00:00:00.000Z",
      }) as Session,
    headers: new Headers(),
  } as never).authenticated;

  return { collection, values };
};

const notFound = { code: "NOT_FOUND" };

describe("collections", () => {
  it("trims the name and puts the recipe's bookmark in the new collection", async () => {
    const { collection, values } = setup({
      selects: [[{ id: "u1" }], [{ id: 42 }]],
    });

    await expect(
      collection.create({ name: "  Weeknight ", recipeId: 3 }),
    ).resolves.toBe(7);
    expect(values.mock.calls).toEqual([
      [{ name: "Weeknight", userId: "u1" }],
      [{ collectionId: 7, bookmarkId: 42 }],
    ]);
  });

  it.each(["   ", "x".repeat(65)])("rejects the name %j", async (name) => {
    const { collection, values } = setup({});

    await expect(collection.create({ name })).rejects.toMatchObject({
      code: "BAD_REQUEST",
    });
    expect(values).not.toHaveBeenCalled();
  });

  it("caps how many a reader can have", async () => {
    const { collection, values } = setup({ count: 50 });

    await expect(collection.create({ name: "One more" })).rejects.toMatchObject(
      { code: "BAD_REQUEST", message: "You can have up to 50 collections." },
    );
    expect(values).not.toHaveBeenCalled();
  });

  it("reports a collection that isn't the reader's as missing", async () => {
    const { collection, values } = setup({ written: [] });

    await expect(
      collection.rename({ id: 1, name: "Mine" }),
    ).rejects.toMatchObject(notFound);
    await expect(collection.delete(1)).rejects.toMatchObject(notFound);
    await expect(
      collection.setRecipe({ collectionId: 1, recipeId: 3, included: true }),
    ).rejects.toMatchObject(notFound);
    expect(values).not.toHaveBeenCalled();
  });

  it("only takes recipes the reader has saved", async () => {
    const { collection, values } = setup({ selects: [[{ id: 1 }], []] });

    await expect(
      collection.setRecipe({ collectionId: 1, recipeId: 3, included: true }),
    ).rejects.toMatchObject(notFound);
    expect(values).not.toHaveBeenCalled();
  });
});
