"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { z } from "zod";

import { Path } from "@/config/paths";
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
  sendAccountExistsEmail,
  sendPasswordResetEmail,
  sendVerificationEmail,
} from "@/server/auth/email";
import type { RateLimitResult } from "@/server/auth/rateLimit";
import { consumeToken, createToken } from "@/server/auth/tokens";
import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import { userEmailEquals } from "@/server/db/user-email";

const formError = (message: string): FormState => ({
  errors: { _form: [message] },
});

const INVALID_RESET_LINK = formError(
  "This reset link is invalid or has expired.",
);

const getRequestIp = async () => getClientIp(await headers());

const findUserByEmail = (email: string) =>
  db.query.users.findFirst({ where: userEmailEquals(email) });

const parseForm = <S extends z.ZodObject>(schema: S, formData: FormData) =>
  schema.safeParse(
    Object.fromEntries(
      Object.keys(schema.shape).map((key) => [key, formData.get(key)]),
    ),
  );

/** Applies the rate limit, then runs `action`, logging and reporting any error */
const runLimited = async (
  limit: Promise<RateLimitResult>,
  failure: { log: string; message: string },
  action: () => Promise<FormState>,
): Promise<FormState> => {
  const result = await limit;
  if (!result.allowed) {
    return formError(tooManyAttemptsMessage(result.retryAfterMs));
  }

  try {
    return await action();
  } catch (error) {
    console.error(`${failure.log}:`, error);
    return formError(failure.message);
  }
};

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
  const validatedFields = parseForm(RegisterFormSchema, formData);

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const { name, email, password } = validatedFields.data;

  const result = await runLimited(
    limitRegistration(await getRequestIp()),
    {
      log: "Registration error",
      message: "An error occurred during registration. Please try again.",
    },
    async () => {
      // An existing address gets the same response as a new one, so registration doesn't reveal accounts
      const notifyExisting = async () => {
        const token = await createToken("reset-password", email);
        if (token) await sendAccountExistsEmail(email, token);
        return { success: true };
      };

      if (await findUserByEmail(email)) return notifyExisting();

      const hashedPassword = await bcrypt.hash(password, 10);

      // The unique lower(email) index rejects a concurrent duplicate.
      try {
        await db.insert(users).values({
          name,
          email,
          password: hashedPassword,
        });
      } catch (error) {
        if (isUniqueViolation(error)) return notifyExisting();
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
    },
  );

  // Outside runLimited's try/catch, which would swallow the redirect.
  if (result?.success) redirect(`${Path.LOGIN}?registered=true`);
  return result;
}

export async function resendVerificationEmail(
  rawEmail: string,
): Promise<FormState> {
  const email = normalizeEmail(rawEmail);

  return runLimited(
    limitEmailRequest(await getRequestIp(), email),
    {
      log: "Resend verification email error",
      message: "Couldn't send the confirmation email. Please try again.",
    },
    async () => {
      const user = await findUserByEmail(email);

      // Respond the same way whether or not the account exists to avoid leaking registered emails
      if (user?.password && !user.emailVerified) {
        const token = await createToken("verify-email", email);
        if (token) await sendVerificationEmail(email, token);
      }

      return { success: true };
    },
  );
}

export async function requestPasswordReset(
  _: unknown,
  formData: FormData,
): Promise<FormState> {
  const validatedFields = parseForm(RequestPasswordResetFormSchema, formData);

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const { email } = validatedFields.data;

  return runLimited(
    limitEmailRequest(await getRequestIp(), email),
    {
      log: "Password reset request error",
      message: "Couldn't send the reset link. Please try again.",
    },
    async () => {
      // Respond the same way whether or not the account exists to avoid leaking registered emails
      if (await findUserByEmail(email)) {
        const token = await createToken("reset-password", email);
        if (token) await sendPasswordResetEmail(email, token);
      }

      return { success: true };
    },
  );
}

export async function resetPassword(
  _: unknown,
  formData: FormData,
): Promise<FormState> {
  const validatedFields = parseForm(ResetPasswordFormSchema, formData);

  if (!validatedFields.success) {
    const { password } = validatedFields.error.flatten().fieldErrors;
    return password ? { errors: { password } } : INVALID_RESET_LINK;
  }

  const { token, password } = validatedFields.data;

  const result = await runLimited(
    limitTokenUse(await getRequestIp()),
    {
      log: "Password reset error",
      message:
        "An error occurred while resetting your password. Please try again.",
    },
    async () => {
      const email = await consumeToken("reset-password", token);
      if (!email) return INVALID_RESET_LINK;

      const hashedPassword = await bcrypt.hash(password, 10);

      // Opening the link proves ownership of the address, so it also confirms the email
      await db
        .update(users)
        .set({
          password: hashedPassword,
          passwordChangedAt: new Date(),
          emailVerified: new Date(),
          updatedAt: new Date(),
        })
        .where(userEmailEquals(email));

      return { success: true };
    },
  );

  if (result?.success) redirect(`${Path.LOGIN}?reset=true`);
  return result;
}

export async function verifyEmail(
  _: unknown,
  formData: FormData,
): Promise<FormState> {
  const token = formData.get("token");
  const invalid = formError(
    "This confirmation link is invalid or has expired.",
  );

  if (typeof token !== "string" || !token) return invalid;

  const result = await runLimited(
    limitTokenUse(await getRequestIp()),
    {
      log: "Email verification error",
      message: "Couldn't confirm your email. Please try again.",
    },
    async () => {
      const email = await consumeToken("verify-email", token);
      if (!email) return invalid;

      await db
        .update(users)
        .set({ emailVerified: new Date(), updatedAt: new Date() })
        .where(userEmailEquals(email));

      return { success: true };
    },
  );

  if (result?.success) redirect(`${Path.LOGIN}?verified=true`);
  return result;
}
