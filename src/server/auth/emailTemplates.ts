import { Path } from "@/config/paths";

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

export const renderLayout = (content: string, footer?: string) => `
  <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
    <h2>Easy and Tasty</h2>
    ${content}${footer ? `\n    <p style="color: #666; font-size: 12px;">${footer}</p>` : ""}
  </div>
`;

const renderEmail = (message: string, cta: string, link: string) =>
  renderLayout(
    `<p>${message}</p>
    <p>
      <a href="${escapeHtml(link)}" style="display: inline-block; padding: 10px 16px; background: #b9512e; color: #fff; text-decoration: none; border-radius: 6px;">${cta}</a>
    </p>`,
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
  html: renderLayout(renderPlainText(body), footer),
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
