import { Path } from "@/config/paths";
import { env } from "@/env";

export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

export const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

// Hex approximations of the app theme's oklch tokens; email clients don't support oklch or CSS variables.
export const emailColors = {
  background: "#eff3e8",
  card: "#ffffff",
  ink: "#22201c",
  muted: "#5b5f55",
  border: "#dde2d5",
  tomato: "#b9482d",
  primary: "#b9512e",
};

const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
export const DISPLAY = `'Bricolage Grotesque', ${SANS}`;
const SERIF = "Georgia, 'Times New Roman', serif";

export const renderLayout = (
  content: string,
  footer?: string,
) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
</head>
<body style="margin: 0; padding: 0; background: ${emailColors.background};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: ${emailColors.background};">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 560px;">
          <tr>
            <td align="center" style="padding: 0 0 24px;">
              <a href="${env.NEXT_PUBLIC_APP_URL}" style="text-decoration: none;">
                <img src="${env.NEXT_PUBLIC_APP_URL}/logo.png" alt="Easy and Tasty" width="200" height="39" style="display: block; border: 0; width: 200px; height: auto; font-family: ${SERIF}; font-size: 26px; font-style: italic; font-weight: 700; color: ${emailColors.tomato};">
              </a>
            </td>
          </tr>
          <tr>
            <td style="background: ${emailColors.card}; border: 1px solid ${emailColors.border}; border-radius: 16px; padding: 32px; font-family: ${SANS}; font-size: 16px; line-height: 1.6; color: ${emailColors.ink};">
              ${content}
            </td>
          </tr>${
            footer
              ? `
          <tr>
            <td align="center" style="padding: 20px 24px 0; font-family: ${SANS}; font-size: 12px; line-height: 1.5; color: ${emailColors.muted};">
              ${footer}
            </td>
          </tr>`
              : ""
          }
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

export const renderButton = (label: string, link: string) =>
  `<a href="${escapeHtml(link)}" style="display: inline-block; padding: 12px 22px; background: ${emailColors.primary}; color: #fdfcfa; font-family: ${DISPLAY}; font-weight: 600; text-decoration: none; border-radius: 10px;">${label}</a>`;

const renderEmail = (message: string, cta: string, link: string) =>
  renderLayout(
    `<p style="margin: 0 0 24px;">${message}</p>
              <p style="margin: 0;">${renderButton(cta, link)}</p>`,
    "If you didn't request this, you can safely ignore this email.",
  );

/** Plain text to HTML: blank lines separate paragraphs, single newlines become <br>. */
export const renderPlainText = (text: string) =>
  text
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map(
      (paragraph) => `<p>${escapeHtml(paragraph).replaceAll("\n", "<br>")}</p>`,
    )
    .join("\n    ");

/** A one-off message an editor writes from the dashboard; `body` is plain text, `footer` HTML. */
export const buildCustomEmail = (
  subject: string,
  body: string,
  footer?: string,
): EmailContent => ({
  subject,
  text: body,
  html: renderLayout(
    `<h1 style="margin: 0 0 16px; font-family: ${DISPLAY}; font-size: 24px; line-height: 1.25; color: ${emailColors.ink};">${escapeHtml(subject)}</h1>
              ${renderPlainText(body)}`,
    footer,
  ),
});

const buildEmail = (
  subject: string,
  message: string,
  cta: string,
  link: string,
): EmailContent => ({
  subject,
  text: `${message}\n\n${link}`,
  html: renderEmail(message, cta, link),
});

export const buildVerificationEmail = (link: string) =>
  buildEmail(
    "Confirm your email",
    "Thanks for signing up! Please confirm your email address. The link is valid for 24 hours.",
    "Confirm email",
    link,
  );

export const buildAccountExistsEmail = (link: string) =>
  buildEmail(
    "You already have an account",
    "Someone tried to sign up with this email, but you already have an account. If you forgot your password, you can reset it. The link is valid for 1 hour.",
    "Reset password",
    link,
  );

export const buildPasswordResetEmail = (link: string) =>
  buildEmail(
    "Reset your password",
    "We received a request to reset your password. The link is valid for 1 hour.",
    "Reset password",
    link,
  );

export const emailTemplates = {
  verification: {
    label: "Email verification",
    path: Path.VERIFY_EMAIL,
    build: buildVerificationEmail,
  },
  accountExists: {
    label: "Account exists",
    path: Path.RESET_PASSWORD,
    build: buildAccountExistsEmail,
  },
  passwordReset: {
    label: "Password reset",
    path: Path.RESET_PASSWORD,
    build: buildPasswordResetEmail,
  },
};

export type EmailTemplateId = keyof typeof emailTemplates;
