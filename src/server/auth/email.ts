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

interface Email extends EmailContent {
  to: string;
}

const transporter = env.SMTP_HOST
  ? nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
    })
  : null;

export async function sendEmail({ to, subject, text, html }: Email) {
  // Without SMTP configured (local development) print the email instead of sending it
  if (!transporter) {
    console.info(`[email] To: ${to}\nSubject: ${subject}\n\n${text}`);
    return;
  }

  await transporter.sendMail({ from: env.EMAIL_FROM, to, subject, text, html });
}

export const getLink = (path: Path, token: string) =>
  `${env.APP_URL}${path}?token=${token}`;

export async function sendVerificationEmail(email: string, token: string) {
  await sendEmail({
    to: email,
    ...buildVerificationEmail(getLink(Path.VERIFY_EMAIL, token)),
  });
}

export async function sendAccountExistsEmail(email: string, token: string) {
  await sendEmail({
    to: email,
    ...buildAccountExistsEmail(getLink(Path.RESET_PASSWORD, token)),
  });
}

export async function sendPasswordResetEmail(email: string, token: string) {
  await sendEmail({
    to: email,
    ...buildPasswordResetEmail(getLink(Path.RESET_PASSWORD, token)),
  });
}
