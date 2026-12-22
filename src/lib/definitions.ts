import { z } from "zod";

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
  .max(MAX_EMAIL_LENGTH, { message: "Please enter a valid email." })
  .pipe(z.email({ message: "Please enter a valid email." }));

const PasswordSchema = z
  .string()
  .min(8, { message: "Password must be at least 8 characters long" })
  .regex(/[a-zA-Z]/, {
    message: "Password must contain at least one letter.",
  })
  .regex(/[0-9]/, { message: "Password must contain at least one number." })
  .regex(/[^a-zA-Z0-9]/, {
    message: "Password must contain at least one special character.",
  })
  .refine(
    (password) =>
      new TextEncoder().encode(password).length <= MAX_PASSWORD_BYTES,
    {
      message: `Password is too long. Use at most ${MAX_PASSWORD_BYTES} characters, fewer with accents or emoji.`,
    },
  );

export const RegisterFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters long." })
    .max(80, { message: "Name must be at most 80 characters long." }),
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
