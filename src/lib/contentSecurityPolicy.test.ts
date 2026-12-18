import { describe, expect, it } from "vitest";

import { buildContentSecurityPolicy } from "./contentSecurityPolicy";

const parse = (policy: string) =>
  new Map(
    policy.split("; ").map((directive) => {
      const [name = "", ...sources] = directive.split(" ");
      return [name, sources];
    }),
  );

describe("buildContentSecurityPolicy", () => {
  it("locks down framing, plugins, base URLs and connections in production", () => {
    const policy = parse(buildContentSecurityPolicy());

    expect(policy.get("frame-ancestors")).toEqual(["'none'"]);
    expect(policy.get("object-src")).toEqual(["'none'"]);
    expect(policy.get("base-uri")).toEqual(["'self'"]);
    expect(policy.get("connect-src")).toEqual(["'self'"]);
    expect(policy.get("frame-src")).toEqual([
      "https://www.youtube-nocookie.com",
    ]);
    expect(policy.has("upgrade-insecure-requests")).toBe(true);
  });

  it("allows inline scripts but not eval in production", () => {
    const scriptSrc = parse(buildContentSecurityPolicy()).get("script-src");

    expect(scriptSrc).toEqual(["'self'", "'unsafe-inline'"]);
  });

  it("allows the image hosts the app renders", () => {
    const imgSrc = parse(buildContentSecurityPolicy()).get("img-src");

    expect(imgSrc).toEqual(
      expect.arrayContaining([
        "https://utfs.io",
        "https://*.ufs.sh",
        "https://lh3.googleusercontent.com",
        "data:",
        "blob:",
      ]),
    );
  });

  it("lets the sign-in form redirect to Google", () => {
    const formAction = parse(buildContentSecurityPolicy()).get("form-action");

    expect(formAction).toContain("https://accounts.google.com");
  });

  it("adds eval in development", () => {
    const scriptSrc = parse(buildContentSecurityPolicy({ isDev: true })).get(
      "script-src",
    );

    expect(scriptSrc).toContain("'unsafe-eval'");
  });

  it("can leave out the https upgrade for sites served over http", () => {
    const policy = buildContentSecurityPolicy({
      upgradeInsecureRequests: false,
    });

    expect(policy).not.toContain("upgrade-insecure-requests");
  });

  it("only allows vercel.live on preview deployments", () => {
    expect(buildContentSecurityPolicy()).not.toContain("vercel");

    const policy = parse(buildContentSecurityPolicy({ isVercelPreview: true }));

    expect(policy.get("script-src")).toContain("https://vercel.live");
    expect(policy.get("connect-src")).toEqual([
      "'self'",
      "https://vercel.live",
      "wss://ws-us3.pusher.com",
    ]);
    expect(policy.get("frame-src")).toEqual([
      "https://www.youtube-nocookie.com",
      "https://vercel.live",
    ]);
    expect(policy.get("frame-ancestors")).toEqual(["'none'"]);
  });

  it("lists each directive once", () => {
    const names = buildContentSecurityPolicy({
      isDev: true,
      isVercelPreview: true,
    })
      .split("; ")
      .map((directive) => directive.split(" ")[0]);

    expect(new Set(names).size).toBe(names.length);
  });
});
