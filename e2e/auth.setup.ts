import { expect, test as setup } from "@playwright/test";

import { EDITOR, EDITOR_STORAGE_STATE, logIn } from "./fixtures";

setup("log in as the seeded editor", async ({ page }) => {
  await page.goto("/login");
  await logIn(page, EDITOR);

  await page.waitForURL("**/dashboard");
  await expect(
    page.getByRole("link", { name: "Recipes", exact: true }),
  ).toBeVisible();

  await page.context().storageState({ path: EDITOR_STORAGE_STATE });
});
