import { afterEach, describe, expect, it, vi } from "vitest";

import { getShareUrl } from "@/components/app/shareUrl";

describe("getShareUrl", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("prefixes the path with the configured app URL", () => {
    expect(getShareUrl("/recipe/pancakes", "https://example.com")).toBe(
      "https://example.com/recipe/pancakes",
    );
  });

  it("drops a trailing slash from the app URL", () => {
    expect(getShareUrl("/recipe/pancakes", "https://example.com/")).toBe(
      "https://example.com/recipe/pancakes",
    );
  });

  it("reads NEXT_PUBLIC_APP_URL by default", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://env.example.com");
    expect(getShareUrl("/articles/tips")).toBe(
      "https://env.example.com/articles/tips",
    );
  });

  it("falls back to the current origin when no app URL is set", () => {
    vi.stubGlobal("window", { location: { origin: "http://localhost:3000" } });
    expect(getShareUrl("/recipe/pancakes", "")).toBe(
      "http://localhost:3000/recipe/pancakes",
    );
  });

  it("returns the bare path when rendered on the server without an app URL", () => {
    expect(getShareUrl("/recipe/pancakes", "")).toBe("/recipe/pancakes");
  });
});
