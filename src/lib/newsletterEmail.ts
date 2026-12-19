import {
  buildCustomEmail,
  emailColors,
  escapeHtml,
  renderLayout,
} from "@/server/auth/emailTemplates";

const unsubscribeFooter = (unsubscribeUrl: string) =>
  `You get this email because you subscribed to recipe emails from Easy and Tasty.<br> <a href="${escapeHtml(unsubscribeUrl)}" style="color: ${emailColors.muted};">Unsubscribe</a>`;

/** Wraps already-escaped HTML in the layout with the unsubscribe footer */
export const renderSubscriberEmail = (
  content: string,
  unsubscribeUrl: string,
) => renderLayout(content, unsubscribeFooter(unsubscribeUrl));

export const renderBroadcast = (
  { subject, body }: { subject: string; body: string },
  unsubscribeUrl: string,
) => {
  const email = buildCustomEmail(
    subject,
    body,
    unsubscribeFooter(unsubscribeUrl),
  );
  return { ...email, text: `${email.text}\n\nUnsubscribe: ${unsubscribeUrl}` };
};
