import { describe, expect, it } from "vitest";

import {
  ProfileSchema,
  RegisterFormSchema,
  RequestPasswordResetFormSchema,
} from "./definitions";

const passwordOk = (password: string) =>
  RegisterFormSchema.shape.password.safeParse(password).success;

describe("password length", () => {
  it("is capped at bcrypt's 72 bytes, not 72 characters", () => {
    expect(passwordOk(`a1!${"x".repeat(69)}`)).toBe(true);
    expect(passwordOk(`a1!${"x".repeat(70)}`)).toBe(false);
    expect(passwordOk(`a1!${"ż".repeat(35)}`)).toBe(false);
  });
});

describe("email length", () => {
  it("rejects addresses longer than the column", () => {
    const email = `${"a".repeat(60)}@${"b.".repeat(100)}com`;
    const { email: schema } = RequestPasswordResetFormSchema.shape;

    expect(schema.safeParse("cook@example.com").success).toBe(true);
    expect(schema.safeParse(email).success).toBe(false);
  });
});

describe("ProfileSchema", () => {
  it("trims the name and accepts only listed avatars", () => {
    expect(ProfileSchema.parse({ name: " Max ", avatar: "🍕" })).toEqual({
      name: "Max",
      avatar: "🍕",
    });
    expect(ProfileSchema.safeParse({ name: "Max", avatar: "💩" }).success).toBe(
      false,
    );
    expect(ProfileSchema.safeParse({ name: " a ", avatar: "🍕" }).success).toBe(
      false,
    );
  });
});
