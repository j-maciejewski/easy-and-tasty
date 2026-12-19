import { describe, expect, it } from "vitest";

import { planMigrations } from "./migrationPlan";

const local = [
  { tag: "0000_a", hash: "a", folderMillis: 1 },
  { tag: "0001_b", hash: "b", folderMillis: 2 },
  { tag: "0002_c", hash: "c", folderMillis: 3 },
];

describe("planMigrations", () => {
  it("returns the migrations newer than the last applied one", () => {
    expect(planMigrations(local, [{ hash: "a", created_at: "1" }])).toEqual(
      local.slice(1),
    );
  });

  it("returns nothing when everything is applied, or the database is ahead", () => {
    const applied = [
      ...local.map((m) => ({ hash: m.hash, created_at: m.folderMillis })),
      { hash: "d", created_at: 4 },
    ];
    expect(planMigrations(local, applied)).toEqual([]);
  });

  it("refuses an empty table", () => {
    expect(() => planMigrations(local, [])).toThrow(/empty/);
  });

  it("refuses a gap below the last applied migration", () => {
    expect(() =>
      planMigrations(local, [
        { hash: "a", created_at: 1 },
        { hash: "c", created_at: 3 },
      ]),
    ).toThrow(/0001_b is not recorded/);
  });

  it("refuses a migration edited after it was applied", () => {
    expect(() => planMigrations(local, [{ hash: "x", created_at: 1 }])).toThrow(
      /0000_a was edited/,
    );
  });
});
