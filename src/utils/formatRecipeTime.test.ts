import { expect, it } from "vitest";

import { formatRecipeTime } from "./formatRecipeTime";

it.each([
  [0, "0 min"],
  [45, "45 min"],
  [150, "150 min"],
  [179, "179 min"],
  [180, "3 h"],
  [225, "3 h 45 min"],
  [1500, "25 h"],
  [2879, "47 h 59 min"],
  [2880, "2 days"],
  [2900, "2 days 20 min"],
  [4530, "3 days 3 h 30 min"],
])("formats %i minutes as %s", (minutes, expected) => {
  expect(formatRecipeTime(minutes)).toBe(expected);
});
