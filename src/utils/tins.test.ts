import { describe, expect, test } from "vitest";

import {
  convertTinSize,
  findTin,
  formatTinParam,
  getTinFactor,
  parseTinParam,
} from "./tins";

const round = (width: number) =>
  ({ shape: "round", width, length: width }) as const;
const square = (width: number) =>
  ({ shape: "square", width, length: width }) as const;
const rectangular = (width: number, length: number) =>
  ({ shape: "rectangular", width, length }) as const;

describe("getTinFactor", () => {
  test.each([
    [round(20), round(23), 1.3],
    [round(23), round(20), 0.75],
    [round(20), round(20), 1],
    [round(23), square(20), 0.95],
    [square(20), rectangular(23, 33), 1.9],
    [round(60), round(5), 0.01],
    // Only a rectangle has a second side
    [{ ...square(20), length: 99 }, { ...round(23), length: 99 }, 1.05],
  ])("%o to %o is %d", (recipe, own, factor) => {
    expect(getTinFactor(recipe, own)).toBe(factor);
  });
});

test("converts sizes to the ones tins are sold in", () => {
  expect([18, 20, 23, 24, 33].map((cm) => convertTinSize(cm, "in"))).toEqual([
    7, 8, 9, 9.5, 13,
  ]);
  expect([8, 9, 13].map((inches) => convertTinSize(inches, "cm"))).toEqual([
    20, 23, 33,
  ]);
});

test("a tin survives the URL, and a bad parameter is ignored", () => {
  for (const tin of [round(20), square(20.5), rectangular(23, 33)]) {
    expect(parseTinParam(formatTinParam(tin))).toEqual(tin);
  }
  for (const param of [
    null,
    "",
    "round",
    "round-0",
    "round-900",
    "round-20x30",
    "rectangular-20",
    "rectangular-20x0",
    "oval-20",
  ]) {
    expect(parseTinParam(param)).toBeNull();
  }
});

describe("findTin", () => {
  test.each([
    ["* 20 cm round cake tin, 8 cm deep", round(20)],
    ["* 20 cm springform tin (at least 7 cm deep)", round(20)],
    ["* 23 cm loose-bottomed tart tin, 4 cm deep", round(23)],
    ["* 24 cm round cake tin or tart tin, about 4 cm deep", round(24)],
    ["* 20 cm square tin, at least 5 cm deep", square(20)],
    ["* 20 x 20 cm dish or 1.5 litre serving dish", square(20)],
    ["* 23 x 33 cm baking dish (about 5 cm deep)", rectangular(23, 33)],
    ["* Baking dish about 30 x 20 cm and 6 cm deep", rectangular(20, 30)],
    ["* 2 litre ovenproof dish (about 25 x 20 cm)", rectangular(20, 25)],
    ["Line a 9-inch springform pan.", round(23)],
    ["Grease a 9x13-inch baking pan.", rectangular(23, 33)],
    ['Grease a 9"x13" baking pan.', rectangular(23, 33)],
    ["* 23 x 33 x 5 cm baking tin", rectangular(23, 33)],
    ["* 20 cm (8 inch) round cake tin", round(20)],
    ["* 8-inch (20 cm) square baking pan", square(20)],
    ["* 20 cm round cake tin\n\nLine the 20 cm cake tin.", round(20)],
    [
      "* 20 cm round tin\n\n### Variations:\n* Use a 23 cm round tin",
      round(20),
    ],
  ])("%s", (text, tin) => {
    expect(findTin(text)).toEqual(tin);
  });

  test.each([
    // No size, or one without a shape
    "* Baking dish",
    "* 20 cm cake tin",
    "* Small cast-iron pan or ovenproof dish (about 18 cm)",
    // Alternatives and several tins
    "* 20 cm square or round loose-bottomed tin",
    "* 20 cm square baking tin (or 23 cm round), greased",
    "* 1.5–2 litre pie dish (about 24 cm round or 20 x 28 cm oblong)",
    "* 20–23 cm round cake tin",
    "* Two 20 cm round cake tins",
    "* 2 x 20 cm round cake tin",
    "* 20 cm round tin\n* 23 cm square tin",
    // Not a tin whose area decides
    "* 900 g loaf tin (about 23 x 13 cm)",
    "* Large roasting tin (about 35 x 25 cm)",
    "* 28 cm frying pan",
    "* 30 x 20 cm oval baking dish",
    // Sizes of something else
    "Roll it into a 30 cm circle, large enough to line the tin with a 2 cm overhang.",
    "* 5 cm deep baking dish",
    "* Deep baking dish, 5 inches deep",
    "### Variations:\n* Bake in a 23 cm square tin",
  ])("finds nothing in %s", (text) => {
    expect(findTin(text)).toBeNull();
  });
});
