type JsonLdProps = {
  data: Record<string, unknown>;
};

// Escapes "<" so content (e.g. a recipe title containing "</script>") can't
// break out of the script tag.
export const JsonLd = ({ data }: JsonLdProps) => (
  <script
    type="application/ld+json"
    // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inlined; "<" is escaped
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);
