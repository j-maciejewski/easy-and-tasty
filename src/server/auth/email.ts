import "server-only";

import nodemailer from "nodemailer";

import { Path } from "@/config/paths";
import { env } from "@/env";
import {
  buildAccountExistsEmail,
  buildPasswordResetEmail,
  buildVerificationEmail,
  type EmailContent,
} from "@/server/auth/emailTemplates";
import { db } from "@/server/db";
import { emailLog } from "@/server/db/schema";

interface Email extends EmailContent {
  type: (typeof emailLog.$inferInsert)["type"];
  to: string;
  headers?: Record<string, string>;
}

const transporter = env.SMTP_HOST
  ? nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
    })
  : null;

const logEmail = (entry: typeof emailLog.$inferInsert) =>
  db
    .insert(emailLog)
    .values(entry)
    .catch((error) => console.error("[email] Failed to log email", error));

export async function sendEmail({
  type,
  to,
  subject,
  text,
  html,
  headers,
}: Email) {
  const log = { type, recipient: to, subject };

  // Without SMTP configured (local development) print the email instead of sending it
  if (!transporter) {
    console.info(`[email] To: ${to}\nSubject: ${subject}\n\n${text}`);
    await logEmail({ ...log, status: "skipped" });
    return;
  }

  try {
    await transporter.sendMail({
      from: env.EMAIL_FROM,
      to,
      subject,
      text,
      html,
      headers,
    });
  } catch (error) {
    await logEmail({ ...log, status: "failed", error: String(error) });
    throw error;
  }
  await logEmail({ ...log, status: "sent" });
}

export const getLink = (path: Path, token: string) =>
  `${env.APP_URL}${path}?token=${token}`;

export async function sendVerificationEmail(email: string, token: string) {
  await sendEmail({
    type: "verification",
    to: email,
    ...buildVerificationEmail(getLink(Path.VERIFY_EMAIL, token)),
  });
}

export async function sendAccountExistsEmail(email: string, token: string) {
  await sendEmail({
    type: "account-exists",
    to: email,
    ...buildAccountExistsEmail(getLink(Path.RESET_PASSWORD, token)),
  });
}

export async function sendPasswordResetEmail(email: string, token: string) {
  await sendEmail({
    type: "password-reset",
    to: email,
    ...buildPasswordResetEmail(getLink(Path.RESET_PASSWORD, token)),
  });
}
