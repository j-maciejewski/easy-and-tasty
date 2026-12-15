"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";

import {
  FormState,
  RegisterFormSchema,
  RequestPasswordResetFormSchema,
  ResetPasswordFormSchema,
} from "@/lib/definitions";
import { normalizeEmail } from "@/lib/email";
import {
  getClientIp,
  limitEmailRequest,
  limitRegistration,
  limitTokenUse,
  tooManyAttemptsMessage,
} from "@/server/auth/authRateLimits";
import {
  sendPasswordResetEmail,
  sendVerificationEmail,
} from "@/server/auth/email";
import type { RateLimitResult } from "@/server/auth/rateLimit";
import { consumeToken, createToken } from "@/server/auth/tokens";
import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import { userEmailEquals } from "@/server/db/user-email";

const USER_EXISTS_ERROR: FormState = {
  errors: {
    _form: ["User with this email already exists"],
  },
};

const getRequestIp = async () => getClientIp(await headers());

const rateLimitedState = (
  result: Extract<RateLimitResult, { allowed: false }>,
): FormState => ({
  errors: { _form: [tooManyAttemptsMessage(result.retryAfterMs)] },
});

// Postgres unique_violation, raised when a concurrent registration wins the race
const isUniqueViolation = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  "code" in error &&
  error.code === "23505";

export async function register(
  _: unknown,
  formData: FormData,
): Promise<FormState> {
  // Validate form fields
  const validatedFields = RegisterFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  // If form validation fails, return errors
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, password } = validatedFields.data;

  const limit = limitRegistration(await getRequestIp());
  if (!limit.allowed) return rateLimitedState(limit);

  try {
    // Check if user already exists
    const existingUser = await db.query.users.findFirst({
      where: userEmailEquals(email),
    });

    if (existingUser) {
      return USER_EXISTS_ERROR;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the user. The unique lower(email) index rejects a concurrent duplicate.
    try {
      await db.insert(users).values({
        name,
        email,
        password: hashedPassword,
      });
    } catch (error) {
      if (isUniqueViolation(error)) return USER_EXISTS_ERROR;
      throw error;
    }

    // The account exists at this point, so a failed email shouldn't fail the registration.
    // The user can request a new confirmation link from the login form.
    try {
      const token = await createToken("verify-email", email);
      if (token) await sendVerificationEmail(email, token);
    } catch (error) {
      console.error("Verification email error:", error);
    }

    return { success: true };
  } catch (error) {
    console.error("Registration error:", error);
    return {
      errors: {
        _form: ["An error occurred during registration. Please try again."],
      },
    };
  }
}

export async function resendVerificationEmail(
  rawEmail: string,
): Promise<FormState> {
  const email = normalizeEmail(rawEmail);

  const limit = limitEmailRequest(await getRequestIp(), email);
  if (!limit.allowed) return rateLimitedState(limit);

  try {
    const user = await db.query.users.findFirst({
      where: userEmailEquals(email),
    });

    // Respond the same way whether or not the account exists to avoid leaking registered emails
    if (user?.password && !user.emailVerified) {
      const token = await createToken("verify-email", email);
      if (token) await sendVerificationEmail(email, token);
    }

    return { success: true };
  } catch (error) {
    console.error("Resend verification email error:", error);
    return {
      errors: {
        _form: ["Couldn't send the confirmation email. Please try again."],
      },
    };
  }
}

export async function requestPasswordReset(
  _: unknown,
  formData: FormData,
): Promise<FormState> {
  const validatedFields = RequestPasswordResetFormSchema.safeParse({
    email: formData.get("email"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email } = validatedFields.data;

  const limit = limitEmailRequest(await getRequestIp(), email);
  if (!limit.allowed) return rateLimitedState(limit);

  try {
    const user = await db.query.users.findFirst({
      where: userEmailEquals(email),
    });

    // Respond the same way whether or not the account exists to avoid leaking registered emails
    if (user) {
      const token = await createToken("reset-password", email);
      if (token) await sendPasswordResetEmail(email, token);
    }

    return { success: true };
  } catch (error) {
    console.error("Password reset request error:", error);
    return {
      errors: {
        _form: ["Couldn't send the reset link. Please try again."],
      },
    };
  }
}

export async function resetPassword(
  _: unknown,
  formData: FormData,
): Promise<FormState> {
  const validatedFields = ResetPasswordFormSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    const { password } = validatedFields.error.flatten().fieldErrors;
    return {
      errors: password
        ? { password }
        : { _form: ["This reset link is invalid or has expired."] },
    };
  }

  const { token, password } = validatedFields.data;

  const limit = limitTokenUse(await getRequestIp());
  if (!limit.allowed) return rateLimitedState(limit);

  try {
    const email = await consumeToken("reset-password", token);

    if (!email) {
      return {
        errors: {
          _form: ["This reset link is invalid or has expired."],
        },
      };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Opening the link proves ownership of the address, so it also confirms the email
    await db
      .update(users)
      .set({
        password: hashedPassword,
        emailVerified: new Date(),
        updatedAt: new Date(),
      })
      .where(userEmailEquals(email));

    return { success: true };
  } catch (error) {
    console.error("Password reset error:", error);
    return {
      errors: {
        _form: [
          "An error occurred while resetting your password. Please try again.",
        ],
      },
    };
  }
}

export async function verifyEmail(
  _: unknown,
  formData: FormData,
): Promise<FormState> {
  const token = formData.get("token");
  const invalid: FormState = {
    errors: { _form: ["This confirmation link is invalid or has expired."] },
  };

  if (typeof token !== "string" || !token) return invalid;

  const limit = limitTokenUse(await getRequestIp());
  if (!limit.allowed) return rateLimitedState(limit);

  try {
    const email = await consumeToken("verify-email", token);
    if (!email) return invalid;

    await db
      .update(users)
      .set({ emailVerified: new Date(), updatedAt: new Date() })
      .where(userEmailEquals(email));

    return { success: true };
  } catch (error) {
    console.error("Email verification error:", error);
    return {
      errors: {
        _form: ["Couldn't confirm your email. Please try again."],
      },
    };
  }
}
