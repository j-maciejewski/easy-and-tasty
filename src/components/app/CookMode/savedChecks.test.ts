import { describe, expect, it } from "vitest";

import {
  parseChecks,
  SAVED_CHECKS_TTL_MS,
  serializeChecks,
} from "./savedChecks";

describe("parseChecks", () => {
  const now = 1_000_000_000;

  it("round-trips the ticked indices", () => {
    expect(parseChecks(serializeChecks("v1", [0, 3], now), "v1", now)).toEqual([
      0, 3,
    ]);
  });

  it("drops a list saved for different ingredients", () => {
    expect(parseChecks(serializeChecks("v1", [0], now), "v2", now)).toBeNull();
  });

  it("drops an expired list", () => {
    const raw = serializeChecks("v1", [0], now);
    expect(parseChecks(raw, "v1", now + SAVED_CHECKS_TTL_MS + 1)).toBeNull();
  });

  it("ignores missing or malformed values", () => {
    expect(parseChecks(null, "v1", now)).toBeNull();
    expect(parseChecks("{", "v1", now)).toBeNull();
    expect(parseChecks('{"version":"v1","at":1}', "v1", 1)).toBeNull();
  });
});
