export const EMAIL_TYPES = [
  "verification",
  "account-exists",
  "password-reset",
  "test",
  "custom",
  "newsletter",
  "broadcast",
] as const;

// skipped = SMTP isn't configured, so the email was only printed to the console
export const EMAIL_STATUSES = ["sent", "failed", "skipped"] as const;
