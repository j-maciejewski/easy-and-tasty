import { expect, it } from "vitest";

import { holdOrder } from "./holdOrder";

const items = (...ids: number[]) => ids.map((id) => ({ id }));

it("uses the server's order on the first load", () => {
  expect(holdOrder(undefined, items(3, 1, 2))).toEqual(items(3, 1, 2));
});

it("keeps the shown order but takes the refetched items", () => {
  const fresh = [
    { id: 2, likes: 5 },
    { id: 1, likes: 4 },
  ];
  expect(
    holdOrder(
      [
        { id: 1, likes: 4 },
        { id: 2, likes: 3 },
      ],
      fresh,
    ),
  ).toEqual([
    { id: 1, likes: 4 },
    { id: 2, likes: 5 },
  ]);
});

it("drops deleted items and puts new ones where the server has them", () => {
  expect(holdOrder(items(1, 2, 3), items(3, 9, 1))).toEqual(items(1, 9, 3));
  expect(holdOrder(items(1, 2), items(9, 2, 1))).toEqual(items(9, 1, 2));
  expect(holdOrder(items(1), items(1, 8, 9))).toEqual(items(1, 8, 9));
});
