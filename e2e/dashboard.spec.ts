import { expect, test } from "@playwright/test";

import { EDITOR_STORAGE_STATE } from "./fixtures";

test.use({ storageState: EDITOR_STORAGE_STATE });

test("editor creates and publishes a recipe", async ({ page, context }) => {
  // Unique per run, so the spec can be re-run against the same database.
  const title = `Smoke Test Lentil Soup ${Date.now()}`;

  await page.goto("/dashboard/recipes/new");
  await expect(
    page.getByRole("heading", { name: "New recipe", level: 1 }),
  ).toBeVisible();

  await page.getByRole("textbox", { name: "Title" }).fill(title);
  await page
    .getByRole("textbox", { name: "Description" })
    .fill("A quick red lentil soup.");
  await page
    .getByRole("tabpanel", { name: "Write" })
    .getByRole("textbox")
    .fill(
      "### Ingredients:\n- 200 g red lentils\n- 1 l vegetable stock\n\n### Steps:\n1. Simmer for 20 minutes.",
    );

  await page.getByRole("combobox", { name: "Difficulty" }).click();
  await page.getByRole("option", { name: "Easy" }).click();
  await page.getByRole("spinbutton", { name: "Time (min)" }).fill("25");
  await page.getByRole("spinbutton", { name: "Servings" }).fill("4");

  await page.getByRole("button", { name: "Add cuisines" }).click();
  await page.getByRole("menuitemcheckbox", { name: "Indian" }).click();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Add categories" }).click();
  await page.getByRole("menuitemcheckbox", { name: "Soups" }).click();
  await page.keyboard.press("Escape");

  const publish = page.getByRole("switch", { name: "Publish" });
  await publish.click();
  await expect(publish).toBeChecked();

  await page.getByRole("button", { name: "Create recipe" }).click();

  await expect(page.getByText("Recipe was added.")).toBeVisible();
  await expect(page).toHaveURL(/\/dashboard\/recipes\/\d+/);
  await expect(
    page.getByRole("heading", { name: title, level: 1 }),
  ).toBeVisible();
  await expect(page.getByText("Published", { exact: true })).toBeVisible();

  const [recipePage] = await Promise.all([
    context.waitForEvent("page"),
    page.getByRole("link", { name: "View on site" }).click(),
  ]);
  await expect(
    recipePage.getByRole("heading", { name: title, level: 1 }),
  ).toBeVisible();
  await expect(recipePage.getByText("200 g red lentils")).toBeVisible();
});
