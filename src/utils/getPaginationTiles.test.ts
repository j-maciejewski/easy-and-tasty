import { describe, expect, it } from "vitest";

import { getPaginationTiles } from "@/utils/getPaginationTiles";

describe("getPaginationTiles", () => {
  it("returns no tiles when there are no pages", () => {
    expect(getPaginationTiles(1, 0)).toEqual([]);
  });

  it("returns a single tile for a single page", () => {
    expect(getPaginationTiles(1, 1)).toEqual([1]);
  });

  it("lists every page without ellipsis when totalPages <= 5", () => {
    expect(getPaginationTiles(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(getPaginationTiles(5, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it("shows only a trailing ellipsis near the start", () => {
    expect(getPaginationTiles(1, 10)).toEqual([1, 2, null, 10]);
    expect(getPaginationTiles(2, 10)).toEqual([1, 2, 3, null, 10]);
    expect(getPaginationTiles(3, 10)).toEqual([1, 2, 3, 4, null, 10]);
  });

  it("shows both ellipses in the middle", () => {
    expect(getPaginationTiles(4, 10)).toEqual([1, null, 3, 4, 5, null, 10]);
    expect(getPaginationTiles(5, 10)).toEqual([1, null, 4, 5, 6, null, 10]);
    expect(getPaginationTiles(7, 10)).toEqual([1, null, 6, 7, 8, null, 10]);
  });

  it("shows only a leading ellipsis near the end", () => {
    expect(getPaginationTiles(8, 10)).toEqual([1, null, 7, 8, 9, 10]);
    expect(getPaginationTiles(9, 10)).toEqual([1, null, 8, 9, 10]);
    expect(getPaginationTiles(10, 10)).toEqual([1, null, 9, 10]);
  });

  it("handles the smallest paginated case (6 pages)", () => {
    expect(getPaginationTiles(1, 6)).toEqual([1, 2, null, 6]);
    expect(getPaginationTiles(3, 6)).toEqual([1, 2, 3, 4, null, 6]);
    expect(getPaginationTiles(4, 6)).toEqual([1, null, 3, 4, 5, 6]);
    expect(getPaginationTiles(6, 6)).toEqual([1, null, 5, 6]);
  });

  it("always starts with page 1 and ends with the last page", () => {
    for (let total = 6; total <= 20; total++) {
      for (let current = 1; current <= total; current++) {
        const tiles = getPaginationTiles(current, total);
        expect(tiles[0]).toBe(1);
        expect(tiles.at(-1)).toBe(total);
        expect(tiles).toContain(current);
        const pages = tiles.filter((t) => t !== null);
        expect(new Set(pages).size).toBe(pages.length);
      }
    }
  });
});
