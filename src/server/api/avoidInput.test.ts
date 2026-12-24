import { describe, expect, it } from "vitest";

import { INGREDIENTS, MAX_AVOIDED_INGREDIENTS } from "@/constants/ingredients";

import { avoidInput } from "./avoidInput";

describe("avoidInput", () => {
  it("keeps known ingredients once", () => {
    expect(
      avoidInput.parse(["fish", "constructor", "fish", "no-such", "milk"]),
    ).toEqual(["fish", "milk"]);
    expect(avoidInput.parse(undefined)).toBeUndefined();
  });

  it("refuses long lists and other types", () => {
    const slugs = Object.keys(INGREDIENTS);
    const most = slugs.slice(0, MAX_AVOIDED_INGREDIENTS);

    expect(avoidInput.parse(most)).toEqual(most);
    expect(
      avoidInput.safeParse(slugs.slice(0, MAX_AVOIDED_INGREDIENTS + 1)).success,
    ).toBe(false);
    expect(avoidInput.safeParse("fish").success).toBe(false);
    expect(avoidInput.safeParse([1]).success).toBe(false);
  });
});
