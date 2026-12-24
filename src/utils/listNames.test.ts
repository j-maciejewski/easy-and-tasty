import { expect, it } from "vitest";

import { listNames } from "./listNames";

it("lists names, shortening long lists", () => {
  expect(listNames(["fish"])).toBe("fish");
  expect(listNames(["nuts", "fish"])).toBe("nuts and fish");
  expect(listNames(["nuts", "fish", "milk", "eggs"])).toBe(
    "nuts, fish, milk and eggs",
  );
  expect(listNames(["nuts", "fish", "milk", "eggs", "pork"])).toBe(
    "nuts, fish, milk and 2 more",
  );
});
