import { describe, expect, it } from "vitest";

import { maskEmail, maskEmailIn } from "./maskEmail";

describe("maskEmail", () => {
  it("keeps the first character and the domain", () => {
    expect(maskEmail("jane.doe@example.com")).toBe("j***@example.com");
  });

  it("hides a one-character local part's length too", () => {
    expect(maskEmail("j@example.com")).toBe("j***@example.com");
  });

  it("masks at the last @", () => {
    expect(maskEmail('"a@b"@example.com')).toBe('"***@example.com');
  });

  it("fully masks values that aren't email addresses", () => {
    expect(maskEmail("not-an-email")).toBe("***");
    expect(maskEmail("@example.com")).toBe("***");
  });
});

describe("maskEmailIn", () => {
  it("masks every occurrence, whatever its case", () => {
    expect(
      maskEmailIn(
        "550 <jane.doe@example.com>: mailbox JANE.DOE@EXAMPLE.COM unavailable",
        "Jane.Doe@example.com",
      ),
    ).toBe("550 <J***@example.com>: mailbox J***@example.com unavailable");
  });

  it("treats regex characters in the address literally", () => {
    expect(maskEmailIn("a+b@x.io and aab@x.io", "a+b@x.io")).toBe(
      "a***@x.io and aab@x.io",
    );
  });
});
