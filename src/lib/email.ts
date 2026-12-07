/** Canonical form used to store and compare email addresses. */
export const normalizeEmail = (email: string) => email.trim().toLowerCase();
