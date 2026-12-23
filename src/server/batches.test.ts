import { describe, expect, it } from "vitest";

import { runInBatches } from "./batches";

const table = (rows: number) => async (limit: number) => {
  const changed = Math.min(rows, limit);
  rows -= changed;
  return changed;
};

describe("runInBatches", () => {
  it("drains every job in order", async () => {
    const result = await runInBatches(
      { a: table(25), b: table(10), c: table(0) },
      { size: 10, hasTime: () => true },
    );
    expect(result).toEqual({ a: 25, b: 10, c: 0, complete: true });
  });

  it("stops before the next batch once time runs out", async () => {
    let calls = 0;
    const result = await runInBatches(
      { a: table(100), b: table(5) },
      { size: 10, hasTime: () => calls++ < 3 },
    );
    expect(result).toEqual({ a: 30, complete: false });
  });
});
