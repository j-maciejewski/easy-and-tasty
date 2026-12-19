import { describe, expect, it } from "vitest";

import { emailTemplates } from "./emailTemplates";

describe("email templates", () => {
  it.each(Object.entries(emailTemplates))(
    "%s puts the link in text and html",
    (_, { build }) => {
      const link = "https://example.com/reset-password?token=abc&x=1";
      const email = build(link);

      expect(email.subject).not.toBe("");
      expect(email.text.endsWith(`\n\n${link}`)).toBe(true);
      expect(email.html).toContain(
        'href="https://example.com/reset-password?token=abc&amp;x=1"',
      );
    },
  );
});
