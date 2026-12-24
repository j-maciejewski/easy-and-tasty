import { z } from "zod";

import { AVATAR_EMOJIS } from "@/constants/avatars";
import { USER_NAME_MAX, USER_NAME_MIN } from "@/constants/site";

// Size of the users.email column
const MAX_EMAIL_LENGTH = 256;
// bcrypt ignores everything after this
const MAX_PASSWORD_BYTES = 72;

export type FormState =
  | {
      errors?: {
        name?: string[];
        email?: string[];
        password?: string[];
        _form?: string[];
      };
      message?: string;
      success?: boolean;
    }
  | undefined;

// Trim before validating so autofilled trailing spaces pass, and lowercase so the
// same address always maps to the same account
const EmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(MAX_EMAIL_LENGTH, { error: "Please enter a valid email." })
  .pipe(z.email({ error: "Please enter a valid email." }));

const PasswordSchema = z
  .string()
  .min(8, { error: "Password must be at least 8 characters long" })
  .regex(/[a-zA-Z]/, {
    error: "Password must contain at least one letter.",
  })
  .regex(/[0-9]/, { error: "Password must contain at least one number." })
  .regex(/[^a-zA-Z0-9]/, {
    error: "Password must contain at least one special character.",
  })
  .refine(
    (password) =>
      new TextEncoder().encode(password).length <= MAX_PASSWORD_BYTES,
    {
      error: `Password is too long. Use at most ${MAX_PASSWORD_BYTES} characters, fewer with accents or emoji.`,
    },
  );

const UserNameSchema = z
  .string()
  .trim()
  .min(USER_NAME_MIN, {
    error: `Name must be at least ${USER_NAME_MIN} characters long.`,
  })
  .max(USER_NAME_MAX, {
    error: `Name must be at most ${USER_NAME_MAX} characters long.`,
  });

export const ProfileSchema = z.object({
  name: UserNameSchema,
  avatar: z.enum(AVATAR_EMOJIS),
});

export const RegisterFormSchema = z.object({
  name: UserNameSchema,
  email: EmailSchema,
  password: PasswordSchema,
});

export const RequestPasswordResetFormSchema = z.object({
  email: EmailSchema,
});

export const ResetPasswordFormSchema = z.object({
  token: z.string().min(1),
  password: PasswordSchema,
});
