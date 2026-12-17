import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { articleSlugSchema, RESERVED_SLUGS } from "./formSchemas";

// Folders that add a URL segment; route groups "(x)" are transparent, "[x]" and "_x" add none.
const topLevelSegments = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap(({ name }) => {
      if (name.startsWith("(")) return topLevelSegments(join(dir, name));
      if (name.startsWith("[") || name.startsWith("_")) return [];
      return [name];
    });

describe("RESERVED_SLUGS", () => {
  it("covers every top-level route", () => {
    const segments = topLevelSegments(join(__dirname, "../app"));

    expect(segments.length).toBeGreaterThan(0);
    expect(RESERVED_SLUGS).toEqual(expect.arrayContaining(segments));
  });

  it("rejects reserved article slugs", () => {
    expect(articleSlugSchema.safeParse("dashboard").success).toBe(false);
    expect(articleSlugSchema.safeParse("my-article").success).toBe(true);
  });
});
