import { describe, expect, it } from "vitest";

import { isIssuedBeforePasswordChange } from "./sessionRevocation";

describe("isIssuedBeforePasswordChange", () => {
  const changedAt = new Date("2026-01-01T00:00:10.500Z");
  const changedSec = Math.floor(changedAt.getTime() / 1000);

  it("keeps tokens when the password was never changed", () => {
    expect(isIssuedBeforePasswordChange(1, null)).toBe(false);
  });

  it("rejects tokens issued before the change", () => {
    expect(isIssuedBeforePasswordChange(changedSec - 1, changedAt)).toBe(true);
  });

  it("keeps tokens issued in the same second or later", () => {
    expect(isIssuedBeforePasswordChange(changedSec, changedAt)).toBe(false);
    expect(isIssuedBeforePasswordChange(changedSec + 5, changedAt)).toBe(false);
  });

  it("rejects tokens without iat once a change exists", () => {
    expect(isIssuedBeforePasswordChange(undefined, changedAt)).toBe(true);
  });
});
