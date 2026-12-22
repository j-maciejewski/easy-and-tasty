import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "test" } }));

import { articles } from "@/server/db/schema";

import { cursorPage } from "./helpers";

const page = (value: string, sortBy: "createdAt" | "title" = "createdAt") =>
  cursorPage(articles, sortBy, { value, id: 1 });

describe("cursorPage", () => {
  it.each([
    "2026-01-31 09:30:00.123456+00",
    "2026-01-31 09:30:00+00",
    "2026-01-31 09:30:00.1+05:30",
  ])("accepts the Postgres timestamp %s", (value) => {
    expect(() => page(value)).not.toThrow();
  });

  it.each([
    "",
    "foo 1",
    "2026-02-30 09:30:00+00",
    "2026-01-31 25:30:00+00",
    "0000-01-31 09:30:00+00",
  ])("rejects %j as a bad request", (value) => {
    expect(() => page(value)).toThrow(
      expect.objectContaining({ code: "BAD_REQUEST" }),
    );
  });

  it("takes any text when sorting by title", () => {
    expect(() => page("Żurek", "title")).not.toThrow();
  });
});
