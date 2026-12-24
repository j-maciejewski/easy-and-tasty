import { expect, test as setup } from "@playwright/test";

import {
  EDITOR,
  EDITOR_STORAGE_STATE,
  logIn,
  logInAsViewer,
  OWNER,
  OWNER_STORAGE_STATE,
  VIEWER_STORAGE_STATE,
} from "./fixtures";

for (const { role, account, path } of [
  { role: "owner", account: OWNER, path: OWNER_STORAGE_STATE },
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

setup("log in as the seeded viewer", async ({ page }) => {
  await logInAsViewer(page);

  await page.context().storageState({ path: VIEWER_STORAGE_STATE });
});
