import { createHmac } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  env: { NEXTAUTH_SECRET: "test-secret" as string | undefined },
  draftMode: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ draftMode: mocks.draftMode }));
vi.mock("@/env", () => ({ env: mocks.env }));

import {
  createPreviewToken,
  getPagePreview,
  getPreviewPath,
  PREVIEW_PARAM,
  PREVIEW_TTL_SECONDS,
  verifyPreviewToken,
} from "./preview";

const NOW = Date.UTC(2026, 0, 15, 12, 0, 0);

const encode = (value: unknown) =>
  Buffer.from(JSON.stringify(value)).toString("base64url");

// Signs an arbitrary payload the same way the module does, to prove the
// payload checks hold even when the signature is valid.
const signRaw = (payload: unknown, secret = "test-secret") => {
  const data = encode(payload);
  const signature = createHmac("sha256", secret)
    .update(`preview:${data}`)
    .digest("base64url");
  return `${data}.${signature}`;
};

beforeEach(() => {
  mocks.env.NEXTAUTH_SECRET = "test-secret";
  mocks.draftMode.mockReset();
});

describe("createPreviewToken / verifyPreviewToken", () => {
  it("round-trips a recipe token", () => {
    const token = createPreviewToken({ type: "recipe", id: 42 }, NOW);

    expect(verifyPreviewToken(token, NOW)).toEqual({
      type: "recipe",
      id: 42,
      exp: NOW / 1000 + PREVIEW_TTL_SECONDS,
    });
  });

  it("round-trips an article token", () => {
    const token = createPreviewToken({ type: "article", id: 7 }, NOW);

    expect(verifyPreviewToken(token, NOW)).toMatchObject({
      type: "article",
      id: 7,
    });
  });

  it("produces a URL-safe token", () => {
    const token = createPreviewToken({ type: "recipe", id: 1 }, NOW);

    expect(token).toMatch(/^[\w-]+\.[\w-]+$/);
    expect(encodeURIComponent(token)).toBe(token);
  });

  it("expires after seven days", () => {
    const token = createPreviewToken({ type: "recipe", id: 1 }, NOW);
    const ttlMs = PREVIEW_TTL_SECONDS * 1000;

    expect(PREVIEW_TTL_SECONDS).toBe(7 * 24 * 60 * 60);
    expect(verifyPreviewToken(token, NOW + ttlMs - 1)).not.toBeNull();
    expect(verifyPreviewToken(token, NOW + ttlMs)).toBeNull();
    expect(verifyPreviewToken(token, NOW + ttlMs + 60_000)).toBeNull();
  });

  it("rejects a token whose payload was swapped for another id", () => {
    const token = createPreviewToken({ type: "recipe", id: 1 }, NOW);
    const [, signature] = token.split(".");
    const forged = `${encode({ type: "recipe", id: 2, exp: NOW / 1000 + 60 })}.${signature}`;

    expect(verifyPreviewToken(forged, NOW)).toBeNull();
  });

  it("rejects a token with an altered signature", () => {
    const token = createPreviewToken({ type: "recipe", id: 1 }, NOW);
    const [data, signature = ""] = token.split(".");
    const flipped = `${signature[0] === "A" ? "B" : "A"}${signature.slice(1)}`;

    expect(verifyPreviewToken(`${data}.${flipped}`, NOW)).toBeNull();
    expect(
      verifyPreviewToken(`${data}.${signature.slice(0, -4)}`, NOW),
    ).toBeNull();
  });

  it("rejects a token signed with a different secret", () => {
    const token = signRaw(
      { type: "recipe", id: 1, exp: NOW / 1000 + 60 },
      "other-secret",
    );

    expect(verifyPreviewToken(token, NOW)).toBeNull();
  });

  it("stops accepting tokens once the secret rotates", () => {
    const token = createPreviewToken({ type: "recipe", id: 1 }, NOW);
    mocks.env.NEXTAUTH_SECRET = "rotated-secret";

    expect(verifyPreviewToken(token, NOW)).toBeNull();
  });

  it.each([
    ["an unknown type", { type: "user", id: 1, exp: NOW / 1000 + 60 }],
    ["a missing type", { id: 1, exp: NOW / 1000 + 60 }],
    ["a string id", { type: "recipe", id: "1", exp: NOW / 1000 + 60 }],
    ["a fractional id", { type: "recipe", id: 1.5, exp: NOW / 1000 + 60 }],
    ["a string expiry", { type: "recipe", id: 1, exp: "9999999999" }],
    ["a missing expiry", { type: "recipe", id: 1 }],
    ["a JSON null payload", null],
    ["a JSON array payload", []],
  ])("rejects a correctly signed token with %s", (_, payload) => {
    expect(verifyPreviewToken(signRaw(payload), NOW)).toBeNull();
  });

  it("rejects a correctly signed token whose payload is not JSON", () => {
    const data = Buffer.from("not json").toString("base64url");
    const signature = createHmac("sha256", "test-secret")
      .update(`preview:${data}`)
      .digest("base64url");

    expect(verifyPreviewToken(`${data}.${signature}`, NOW)).toBeNull();
  });

  it.each([
    ["null", null],
    ["undefined", undefined],
    ["an empty string", ""],
    ["no separator", "abc"],
    ["an empty signature", "abc."],
    ["an empty payload", ".abc"],
    ["three segments", "a.b.c"],
  ])("rejects %s without throwing", (_, token) => {
    expect(verifyPreviewToken(token, NOW)).toBeNull();
  });

  it("rejects oversized tokens before doing any crypto work", () => {
    const valid = createPreviewToken({ type: "recipe", id: 1 }, NOW);

    expect(verifyPreviewToken(`${valid}${"A".repeat(512)}`, NOW)).toBeNull();
  });

  it("refuses to sign or verify without a secret", () => {
    mocks.env.NEXTAUTH_SECRET = undefined;

    expect(() => createPreviewToken({ type: "recipe", id: 1 }, NOW)).toThrow(
      /NEXTAUTH_SECRET/,
    );
    expect(() => verifyPreviewToken("abc.def", NOW)).toThrow(/NEXTAUTH_SECRET/);
  });
});

describe("getPreviewPath", () => {
  it("points recipes at /recipe/:slug and articles at /:slug", () => {
    expect(getPreviewPath("recipe", "pad-thai", "t")).toBe(
      `/recipe/pad-thai?${PREVIEW_PARAM}=t`,
    );
    expect(getPreviewPath("article", "about", "t")).toBe(
      `/about?${PREVIEW_PARAM}=t`,
    );
  });

  it("encodes the token for the query string", () => {
    expect(getPreviewPath("recipe", "soup", "a+b/c=")).toBe(
      "/recipe/soup?preview=a%2Bb%2Fc%3D",
    );
  });
});

describe("getPagePreview", () => {
  const params = (value: Record<string, string | string[] | undefined>) =>
    Promise.resolve(value);

  it("returns null outside Draft Mode without reading searchParams", async () => {
    mocks.draftMode.mockResolvedValue({ isEnabled: false });
    const then = vi.fn();
    const searchParams = { then } as unknown as Promise<Record<string, string>>;

    expect(await getPagePreview(searchParams, "recipe")).toBeNull();
    expect(then).not.toHaveBeenCalled();
  });

  it("returns the payload and token for a valid token of the right type", async () => {
    mocks.draftMode.mockResolvedValue({ isEnabled: true });
    const token = createPreviewToken({ type: "recipe", id: 3 });

    expect(
      await getPagePreview(params({ [PREVIEW_PARAM]: token }), "recipe"),
    ).toMatchObject({ type: "recipe", id: 3, token });
  });

  it("does not let a recipe token preview an article", async () => {
    mocks.draftMode.mockResolvedValue({ isEnabled: true });
    const token = createPreviewToken({ type: "recipe", id: 3 });

    expect(
      await getPagePreview(params({ [PREVIEW_PARAM]: token }), "article"),
    ).toBeNull();
  });

  it("ignores missing, repeated or invalid preview params", async () => {
    mocks.draftMode.mockResolvedValue({ isEnabled: true });
    const token = createPreviewToken({ type: "recipe", id: 3 });

    expect(await getPagePreview(params({}), "recipe")).toBeNull();
    expect(
      await getPagePreview(
        params({ [PREVIEW_PARAM]: [token, token] }),
        "recipe",
      ),
    ).toBeNull();
    expect(
      await getPagePreview(params({ [PREVIEW_PARAM]: "nope" }), "recipe"),
    ).toBeNull();
  });
});
