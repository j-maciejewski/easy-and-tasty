import { describe, expect, it } from "vitest";

import {
  buildCustomEmail,
  emailTemplates,
  renderPlainText,
} from "./emailTemplates";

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

describe("renderPlainText", () => {
  it("splits paragraphs on blank lines and keeps single line breaks", () => {
    expect(renderPlainText("Hi there,\r\nline two\n\n \nBye")).toBe(
      "<p>Hi there,<br>line two</p>\n    <p>Bye</p>",
    );
  });

  it("never passes editor text through as HTML", () => {
    expect(
      renderPlainText(`<script>alert("x")</script>\n<img src='x'> & more`),
    ).toBe(
      "<p>&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;<br>&lt;img src=&#39;x&#39;&gt; &amp; more</p>",
    );
  });
});

describe("buildCustomEmail", () => {
  it("wraps the escaped body in the branded layout without the auth footer", () => {
    const email = buildCustomEmail("Hello", "<b>Hi</b>\nthere");

    expect(email.subject).toBe("Hello");
    expect(email.text).toBe("<b>Hi</b>\nthere");
    expect(email.html).toContain("<h2>Easy and Tasty</h2>");
    expect(email.html).toContain("<p>&lt;b&gt;Hi&lt;/b&gt;<br>there</p>");
    expect(email.html).not.toContain("If you didn't request this");
  });
});
