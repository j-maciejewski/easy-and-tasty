/** `jane@example.com` → `j***@example.com`; keeps only the first character of the local part. */
export const maskEmail = (email: string) => {
  const at = email.lastIndexOf("@");
  if (at < 1) return "***";
  return `${email[0]}***${email.slice(at)}`;
};

/** Masks every occurrence of `email` (any case) in free text such as SMTP error messages. */
export const maskEmailIn = (text: string, email: string) =>
  text.replace(
    new RegExp(email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"),
    maskEmail(email),
  );
