import { describe, expect, it } from "vitest";

import { AVOIDED_SCRIPT } from "./avoidedScript";

function run(stored: string | null) {
  const document = { documentElement: { dataset: {} as { avoided?: string } } };
  new Function("localStorage", "document", AVOIDED_SCRIPT)(
    { getItem: () => stored },
    document,
  );
  return document.documentElement.dataset.avoided;
}

describe("AVOIDED_SCRIPT", () => {
  it("marks the page only when something is avoided", () => {
    expect(run('{"fish":"fish"}')).toBe('{"fish":"fish"}');
    expect(run("{}")).toBeUndefined();
    expect(run(null)).toBeUndefined();
    expect(run("{broken")).toBeUndefined();
  });
});
