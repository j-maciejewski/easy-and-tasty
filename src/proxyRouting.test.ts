import { describe, expect, it } from "vitest";

import {
  getAuthRedirect,
  getPreviewRedirect,
  needsSession,
  type ProxySession,
} from "@/proxyRouting";

const editor = { role: "editor" };
const user = { role: "user" };

describe("getPreviewRedirect", () => {
  const request = (pathname: string, search = "", hasDraftModeCookie = false) =>
    getPreviewRedirect({ pathname, search, hasDraftModeCookie });

  it("sends a public preview link through /api/preview", () => {
    expect(request("/recipe/pancakes", "?preview=abc.def")).toBe(
      "/api/preview?token=abc.def&path=%2Frecipe%2Fpancakes",
    );
  });

  it("ignores requests without a preview token", () => {
    expect(request("/recipe/pancakes")).toBeNull();
    expect(request("/recipe/pancakes", "?preview=")).toBeNull();
    expect(request("/recipe/pancakes", "?page=2")).toBeNull();
  });

  it("lets the request through once draft mode is on", () => {
    expect(request("/recipe/pancakes", "?preview=abc", true)).toBeNull();
  });

  it("never redirects dashboard paths", () => {
    expect(request("/dashboard", "?preview=abc")).toBeNull();
    expect(request("/Dashboard/recipes/1", "?preview=abc")).toBeNull();
  });

  it("treats paths that only start with 'dashboard' as public", () => {
    expect(request("/dashboard-tips", "?preview=abc")).toBe(
      "/api/preview?token=abc&path=%2Fdashboard-tips",
    );
  });
});

describe("needsSession", () => {
  it.each([
    "/dashboard",
    "/dashboard/recipes/new",
    "/DASHBOARD/users",
    "/login",
    "/sign-up",
    "/reset-password",
  ])("is true for %s", (pathname) => {
    expect(needsSession(pathname)).toBe(true);
  });

  it.each(["/", "/recipe/pancakes", "/dashboard-tips", "/verify-email"])(
    "is false for %s",
    (pathname) => {
      expect(needsSession(pathname)).toBe(false);
    },
  );
});

describe("getAuthRedirect", () => {
  const redirect = (pathname: string, session: ProxySession, search = "") =>
    getAuthRedirect({ pathname, search }, session);

  describe("dashboard", () => {
    it("sends a signed-out visitor on /dashboard to the login page", () => {
      expect(redirect("/dashboard", null)).toBe("/login");
    });

    it("remembers the deep link, query included", () => {
      expect(redirect("/dashboard/recipes", null, "?page=2&sort=name")).toBe(
        `/login?from=${encodeURIComponent("/dashboard/recipes?page=2&sort=name")}`,
      );
    });

    it("turns away signed-in users who are not editors", () => {
      expect(redirect("/dashboard", user)).toBe("/login");
      expect(redirect("/dashboard/users", {})).toBe(
        "/login?from=%2Fdashboard%2Fusers",
      );
    });

    it("lets editors in", () => {
      expect(redirect("/dashboard", editor)).toBeNull();
      expect(redirect("/dashboard/recipes/1", editor)).toBeNull();
    });

    it("matches the dashboard case-insensitively", () => {
      expect(redirect("/Dashboard", null)).toBe("/login");
    });
  });

  describe("auth pages", () => {
    it.each(["/login", "/sign-up", "/reset-password"])(
      "sends a signed-in user on %s home",
      (pathname) => {
        expect(redirect(pathname, user)).toBe("/");
        expect(redirect(pathname, editor)).toBe("/");
      },
    );

    it.each(["/login", "/sign-up", "/reset-password"])(
      "lets a signed-out visitor open %s",
      (pathname) => {
        expect(redirect(pathname, null)).toBeNull();
      },
    );

    it("keeps a reset link usable while signed in", () => {
      expect(redirect("/reset-password", user, "?token=abc")).toBeNull();
    });
  });

  it("leaves public pages alone", () => {
    expect(redirect("/", null)).toBeNull();
    expect(redirect("/recipe/pancakes", user)).toBeNull();
  });
});
