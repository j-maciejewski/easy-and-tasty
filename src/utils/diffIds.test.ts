import { describe, expect, it } from "vitest";

import { diffIds } from "@/utils/diffIds";

describe("diffIds", () => {
  it("returns ids to add and remove", () => {
    expect(diffIds([1, 2, 3], [2, 3, 4, 5])).toEqual({
      added: [4, 5],
      removed: [1],
    });
  });

  it("returns empty arrays when nothing changed", () => {
    expect(diffIds([3, 1], [1, 3])).toEqual({ added: [], removed: [] });
  });

  it("handles empty inputs", () => {
    expect(diffIds([], [1, 2])).toEqual({ added: [1, 2], removed: [] });
    expect(diffIds([1, 2], [])).toEqual({ added: [], removed: [1, 2] });
  });

  it("ignores duplicate ids", () => {
    expect(diffIds([1, 1], [2, 2, 1])).toEqual({ added: [2], removed: [] });
  });
});
