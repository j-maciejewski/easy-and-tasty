import { expect, test } from "@playwright/test";

import { logIn, VIEWER } from "./fixtures";

const RECIPE = { slug: "gyoza", title: "Gyoza" };

test.describe("bookmarks", { tag: "@advanced" }, () => {
  test("viewer signs in from the bookmark button and toggles a bookmark", async ({
    page,
  }) => {
    await page.goto(`/recipe/${RECIPE.slug}`);

    await page
      .getByRole("button", { name: "Sign in to bookmark recipe" })
      .click();
    const dialog = page.getByRole("dialog", {
      name: "Sign in to bookmark this recipe",
    });
    await logIn(dialog, VIEWER);
    await expect(dialog).toBeHidden();
    // Signing in from the dialog leaves the reader on the recipe
    await expect(page).toHaveURL(`/recipe/${RECIPE.slug}`);

    const bookmark = page.getByRole("button", { name: "Bookmark recipe" });
    await expect(bookmark).toHaveAttribute("aria-pressed", "false");

    await bookmark.click();
    await expect(page.getByText("Recipe saved")).toBeVisible();
    const remove = page.getByRole("button", { name: "Remove recipe bookmark" });
    await expect(remove).toHaveAttribute("aria-pressed", "true");

    await page.goto("/bookmarks");
    await expect(
      page.getByRole("main").getByRole("heading", { name: RECIPE.title }),
    ).toBeVisible();

    // Undo, so the viewer starts with no bookmark on the next run.
    await page.goto(`/recipe/${RECIPE.slug}`);
    await page.getByRole("button", { name: "Remove recipe bookmark" }).click();
    await expect(page.getByText("Bookmark removed")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Bookmark recipe" }),
    ).toHaveAttribute("aria-pressed", "false");

    await page.goto("/bookmarks");
    await expect(
      page.getByRole("main").getByRole("heading", { name: RECIPE.title }),
    ).toBeHidden();
  });
});
