import { describe, expect, it } from "vitest";

import { renderBroadcast } from "./newsletterEmail";

describe("renderBroadcast", () => {
  const email = renderBroadcast(
    { subject: "Hi", body: "<b>bold</b> & co\nline two\n\n<script>x</script>" },
    'https://x.test/u?token="a"&b',
  );

  it("escapes the body and turns blank lines into paragraphs", () => {
    expect(email.html).toContain(
      "<p>&lt;b&gt;bold&lt;/b&gt; &amp; co<br>line two</p>",
    );
    expect(email.html).toContain("<p>&lt;script&gt;x&lt;/script&gt;</p>");
    expect(email.html).not.toMatch(/<script>|<b>/);
  });

  it("escapes the unsubscribe link in the footer", () => {
    expect(email.html).toContain(
      'href="https://x.test/u?token=&quot;a&quot;&amp;b"',
    );
  });

  it("keeps the plain-text body with the unsubscribe link", () => {
    expect(email.text).toBe(
      '<b>bold</b> & co\nline two\n\n<script>x</script>\n\nUnsubscribe: https://x.test/u?token="a"&b',
    );
  });
});
