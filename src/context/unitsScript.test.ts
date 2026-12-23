import { describe, expect, it } from "vitest";

import { UNITS_SCRIPT } from "./unitsScript";

function run(getItem: () => string | null) {
  const document = { documentElement: { dataset: {} as { units?: string } } };
  new Function("localStorage", "document", UNITS_SCRIPT)({ getItem }, document);
  return document.documentElement.dataset.units;
}

describe("UNITS_SCRIPT", () => {
  it("applies only a stored US choice", () => {
    expect(run(() => "us")).toBe("us");
    expect(run(() => "metric")).toBeUndefined();
    expect(run(() => null)).toBeUndefined();
  });

  it("stays metric when storage is blocked", () => {
    expect(
      run(() => {
        throw new Error("blocked");
      }),
    ).toBeUndefined();
  });
});
