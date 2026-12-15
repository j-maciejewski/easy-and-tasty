import type { AdapterAccount } from "next-auth/adapters";
import { describe, expect, it } from "vitest";

import { toAccountValues, toUserValues } from "@/server/auth/adapter";

describe("toUserValues", () => {
  it("drops the OAuth profile image", () => {
    const emailVerified = new Date("2026-01-01T00:00:00Z");
    expect(
      toUserValues({
        name: "Test User",
        email: " Test@Example.com",
        emailVerified,
        image: "https://example.com/avatar.png",
      }),
    ).toEqual({ name: "Test User", email: "test@example.com", emailVerified });
  });

  it("keeps explicit nulls but omits unset fields", () => {
    expect(toUserValues({ name: null, emailVerified: null })).toEqual({
      name: null,
      emailVerified: null,
    });
  });

  it("returns no values for an image-only update", () => {
    expect(toUserValues({ id: "user-1", image: "x" })).toEqual({});
  });
});

describe("toAccountValues", () => {
  it("keeps only account table columns", () => {
    const account: AdapterAccount = {
      userId: "user-1",
      type: "oauth",
      provider: "google",
      providerAccountId: "123",
      access_token: "access",
      expires_at: 1_800_000_000,
      token_type: "bearer",
      scope: "openid email",
      id_token: "id",
      expires_in: 3599,
    };
    expect(toAccountValues(account)).toEqual({
      userId: "user-1",
      type: "oauth",
      provider: "google",
      providerAccountId: "123",
      refresh_token: undefined,
      access_token: "access",
      expires_at: 1_800_000_000,
      token_type: "bearer",
      scope: "openid email",
      id_token: "id",
      session_state: undefined,
    });
  });
});
