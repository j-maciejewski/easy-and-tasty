import { describe, expect, it } from "vitest";

import { countNoun } from "@/utils/countNoun";

describe("countNoun", () => {
  it("uses the singular only for 1", () => {
    expect(countNoun(0, "recipe")).toBe("0 recipes");
    expect(countNoun(1, "recipe")).toBe("1 recipe");
    expect(countNoun(2, "recipe")).toBe("2 recipes");
  });

  it("takes an irregular plural", () => {
    expect(countNoun(1, "reply", "replies")).toBe("1 reply");
    expect(countNoun(2, "reply", "replies")).toBe("2 replies");
  });
});
