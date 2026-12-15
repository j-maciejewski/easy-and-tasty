import type { Locator, Page } from "@playwright/test";

// Accounts created by scripts/db/seed.ts: the first is the editor, the rest
// are viewers. Specs that change a user's data use their own account so they
// can run in parallel.
export const EDITOR = { email: "test1@mail.com", password: "Test1234." };
export const VIEWER = { email: "test2@mail.com", password: "Test1234." };

export const EDITOR_STORAGE_STATE = "e2e/.auth/editor.json";

export const logIn = async (
  scope: Page | Locator,
  { email, password }: { email: string; password: string },
) => {
  await scope.getByLabel("Email").fill(email);
  await scope.getByLabel("Password").fill(password);
  await scope.getByRole("button", { name: "Log in", exact: true }).click();
};
