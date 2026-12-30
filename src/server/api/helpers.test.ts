import { expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));

import { containsPattern, idInput, slugInput } from "./helpers";

it("matches wildcards in a search literally", () => {
  expect(containsPattern("soup")).toBe("%soup%");
  expect(containsPattern("50%_\\")).toBe("%50\\%\\_\\\\%");
});

it("rejects ids an integer column can't hold", () => {
  expect(idInput.safeParse(2_147_483_647).success).toBe(true);
  for (const id of [0, 1.5, 2_147_483_648])
    expect(idInput.safeParse(id).success).toBe(false);
});

it("keeps NUL characters in a slug from reaching Postgres", () => {
  expect(slugInput.parse("pad-thai")).toBe("pad-thai");
  expect(slugInput.parse("pad-thai\0")).toBe("pad-thai\uFFFD");
});
