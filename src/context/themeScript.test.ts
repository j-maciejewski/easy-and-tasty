import { describe, expect, it } from "vitest";

import { THEME_SCRIPT } from "./themeScript";

function run(stored: string | null, systemDark: boolean) {
  const classes = new Set<string>();
  const document = {
    documentElement: {
      classList: {
        add: (c: string) => classes.add(c),
        remove: (...c: string[]) => {
          for (const x of c) classes.delete(x);
        },
      },
    },
  };
  new Function("localStorage", "matchMedia", "document", THEME_SCRIPT)(
    { getItem: () => stored },
    () => ({ matches: systemDark }),
    document,
  );
  return [...classes];
}

describe("THEME_SCRIPT", () => {
  it.each([
    [null, false, "light"],
    [null, true, "dark"],
    ["system", true, "dark"],
    ["light", true, "light"],
    ["dark", false, "dark"],
    ["garbage", false, "light"],
  ] as const)("stored %s, system dark %s → %s", (stored, systemDark, want) => {
    expect(run(stored, systemDark)).toEqual([want]);
  });

  it("swallows storage errors", () => {
    expect(() =>
      new Function("localStorage", THEME_SCRIPT)({
        getItem: () => {
          throw new Error("blocked");
        },
      }),
    ).not.toThrow();
  });
});
