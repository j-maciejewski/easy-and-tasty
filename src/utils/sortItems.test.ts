import { describe, expect, it } from "vitest";

import { sortItems } from "@/utils/sortItems";

type Item = { name: string; views: number };

const make = (): Item[] => [
  { name: "banana", views: 5 },
  { name: "Apple", views: 20 },
  { name: "cherry", views: -1 },
  { name: "apricot", views: 0 },
];

const names = (items: Item[]) => items.map((i) => i.name);
const views = (items: Item[]) => items.map((i) => i.views);

describe("sortItems", () => {
  describe("numbers", () => {
    it("sorts ascending by default", () => {
      expect(views(sortItems(make(), "views"))).toEqual([-1, 0, 5, 20]);
    });

    it("sorts ascending", () => {
      expect(views(sortItems(make(), "views", "asc"))).toEqual([-1, 0, 5, 20]);
    });

    it("sorts descending", () => {
      expect(views(sortItems(make(), "views", "desc"))).toEqual([20, 5, 0, -1]);
    });
  });

  describe("strings", () => {
    it("sorts ascending case-insensitively", () => {
      expect(names(sortItems(make(), "name", "asc"))).toEqual([
        "Apple",
        "apricot",
        "banana",
        "cherry",
      ]);
    });

    it("sorts descending case-insensitively", () => {
      expect(names(sortItems(make(), "name", "desc"))).toEqual([
        "cherry",
        "banana",
        "apricot",
        "Apple",
      ]);
    });
  });

  it("handles empty and single-item arrays", () => {
    expect(sortItems<Item>([], "views")).toEqual([]);
    expect(sortItems([{ name: "a", views: 1 }], "views")).toEqual([
      { name: "a", views: 1 },
    ]);
  });
});
