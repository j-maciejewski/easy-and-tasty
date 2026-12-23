import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    DATABASE_URL: z.url(),
    // Set to "false" behind a transaction-mode pooler (PgBouncer, Supavisor :6543)
    DATABASE_PREPARE: z
      .enum(["true", "false"])
      .default("true")
      .transform((v) => v === "true"),
    APP_URL: z.url(),
    UPLOADTHING_TOKEN: z.string(),
    NEXTAUTH_SECRET:
      process.env.NODE_ENV === "production"
        ? z.string()
        : z.string().optional(),
    SMTP_HOST:
      process.env.NODE_ENV === "production"
        ? z.string()
        : z.string().optional(),
    SMTP_PORT: z.coerce.number().default(465),
    SMTP_USER:
      process.env.NODE_ENV === "production"
        ? z.string()
        : z.string().optional(),
    SMTP_PASSWORD:
      process.env.NODE_ENV === "production"
        ? z.string()
        : z.string().optional(),
    EMAIL_FROM:
      process.env.NODE_ENV === "production"
        ? z.string()
        : z.string().optional(),
    NEXTAUTH_URL: z.url().optional(),
    // Google login is enabled only when both are set (see src/lib/auth.ts)
    GOOGLE_CLIENT_ID: z.string().optional(),
    GOOGLE_CLIENT_SECRET: z.string().optional(),
    // Without it every cron job is rejected (see src/server/cron.ts)
    CRON_SECRET:
      process.env.NODE_ENV === "production"
        ? z.string()
        : z.string().optional(),
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
  },

  client: {
    // Falls back to APP_URL when unset (also inlined for the client in next.config.js)
    NEXT_PUBLIC_APP_URL: z.url(),
  },

  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    DATABASE_PREPARE: process.env.DATABASE_PREPARE,
    APP_URL: process.env.APP_URL,
    NODE_ENV: process.env.NODE_ENV,
    UPLOADTHING_TOKEN: process.env.UPLOADTHING_TOKEN,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASSWORD: process.env.SMTP_PASSWORD,
    EMAIL_FROM: process.env.EMAIL_FROM,
    CRON_SECRET: process.env.CRON_SECRET,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? process.env.APP_URL,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});
