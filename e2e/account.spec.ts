import { expect, test } from "@playwright/test";

import { unique, VIEWER_STORAGE_STATE } from "./fixtures";

test.use({ storageState: VIEWER_STORAGE_STATE });

test("a reader changes their name and avatar", { tag: "@advanced" }, async ({
  page,
}) => {
  await page.goto("/account");

  const nameInput = page.getByLabel("Name", { exact: true });
  const save = page.getByRole("button", { name: "Save profile" });
  const originalName = await nameInput.inputValue();
  const name = unique("Cook");

  const saveProfile = async (newName: string, avatar: string) => {
    await nameInput.fill(newName);
    await page.getByRole("radio", { name: avatar }).check({ force: true });
    const saved = page.waitForResponse((response) =>
      response.url().includes("user.updateProfile"),
    );
    await save.click();
    expect((await saved).ok()).toBe(true);
  };

  try {
    await saveProfile(name, "Pizza");
    // Updates without a reload
    const menuButton = page.getByRole("button", { name: "Open user menu" });
    await expect(menuButton).toHaveText("🍕");

    await page.reload();
    await expect(nameInput).toHaveValue(name);
    await expect(page.getByRole("radio", { name: "Pizza" })).toBeChecked();
    await menuButton.click();
    await expect(page.getByRole("menu")).toContainText(name);
    await page.keyboard.press("Escape");

    await nameInput.fill(" a ");
    await expect(save).toBeDisabled();
  } finally {
    await saveProfile(originalName, "Fried egg");
  }
});

test("units chosen on the account apply to recipes on any device", async ({
  page,
}) => {
  const chooseUnits = async (name: string) => {
    await page.goto("/account");
    const saved = page.waitForResponse((response) =>
      response.url().includes("user.setUnits"),
    );
    await page.getByRole("button", { name, exact: true }).click();
    expect((await saved).ok()).toBe(true);
  };

  try {
    await chooseUnits("US");
    // A device that has never seen the choice
    await page.evaluate(() => localStorage.removeItem("units"));
    await page.goto("/recipe/baked-ziti");
    const recipe = page.getByRole("article");
    await expect(recipe.getByText("1 lb 2 oz ziti or penne")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "US", exact: true }),
    ).toHaveCount(0);
  } finally {
    await chooseUnits("Metric");
  }
});
