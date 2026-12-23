import { expect, test as setup } from "@playwright/test";

import {
  ADMIN,
  ADMIN_STORAGE_STATE,
  EDITOR,
  EDITOR_STORAGE_STATE,
  logIn,
} from "./fixtures";

for (const { role, account, path } of [
  { role: "admin", account: ADMIN, path: ADMIN_STORAGE_STATE },
  { role: "editor", account: EDITOR, path: EDITOR_STORAGE_STATE },
]) {
  setup(`log in as the seeded ${role}`, async ({ page }) => {
    await page.goto("/login");
    await logIn(page, account);

    await page.waitForURL("**/dashboard");
    await expect(
      page.getByRole("link", { name: "Recipes", exact: true }),
    ).toBeVisible();

    await page.context().storageState({ path });
  });
}
