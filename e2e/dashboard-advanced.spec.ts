import { type Browser, expect, type Page, test } from "@playwright/test";

import {
  createRecipe,
  EDITOR_STORAGE_STATE,
  fillSearch,
  logIn,
} from "./fixtures";

// Tests here write to the database, so every name is unique per run and no
// test changes seeded rows that other specs read.
test.describe("dashboard", { tag: "@advanced" }, () => {
  test.use({ storageState: EDITOR_STORAGE_STATE });

  const unique = (prefix: string) => `${prefix} ${Date.now()}`;

  const recipeSlug = (title: string) =>
    title.toLowerCase().replace(/\s+/g, "-");

  const openRowMenu = async (page: Page, table: string, name: string) => {
    await page.goto(`/dashboard/${table}`);
    await fillSearch(page, `Search ${table}`, name);
    await page
      .getByRole("row", { name: new RegExp(name) })
      .getByRole("button", { name: "Open menu" })
      .click();
  };

  test("editing a published recipe updates the public page", async ({
    page,
  }) => {
    const title = unique("E2E Edited Soup");
    await createRecipe(page, title);

    await page
      .getByRole("textbox", { name: "Description" })
      .fill("Now with extra smoked paprika.");
    // The creation toast still covers the button, so submit by keyboard
    // instead of waiting ~4 s for it to time out.
    await page.getByRole("button", { name: "Save changes" }).press("Enter");
    await expect(page.getByText("Recipe was modified.")).toBeVisible();

    await page.goto(`/recipe/${recipeSlug(title)}`);
    await expect(
      page.getByText("Now with extra smoked paprika."),
    ).toBeVisible();
  });

  test("unpublishing and deleting a recipe removes it from the site", async ({
    page,
  }) => {
    const title = unique("E2E Removed Soup");
    await createRecipe(page, title);
    const slug = recipeSlug(title);

    await openRowMenu(page, "recipes", title);
    await page.getByRole("menuitem", { name: "Unpublish Recipe" }).click();
    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Unpublish" })
      .click();
    await expect(page.getByText("Recipe was unpublished.")).toBeVisible();

    expect((await page.goto(`/recipe/${slug}`))?.status()).toBe(404);

    await openRowMenu(page, "recipes", title);
    await page.getByRole("menuitem", { name: "Delete Recipe" }).click();
    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Delete" })
      .click();
    await expect(page.getByText("Recipe was deleted.")).toBeVisible();
    await expect(
      page.getByRole("row", { name: new RegExp(title) }),
    ).toHaveCount(0);
  });

  test("a duplicate category name is rejected", async ({ page }) => {
    const name = unique("E2E Category");

    const create = async () => {
      await page.getByRole("button", { name: "New" }).click();
      const dialog = page.getByRole("dialog", { name: "New category" });
      await dialog.getByRole("textbox", { name: "Name" }).fill(name);
      await dialog
        .getByRole("textbox", { name: "Description" })
        .fill("Created by an e2e test.");
      await dialog.getByRole("button", { name: "Create category" }).click();
      return dialog;
    };

    await page.goto("/dashboard/categories");
    await create();
    await expect(page.getByText("Category was added.")).toBeVisible();

    const dialog = await create();
    await expect(
      page.getByText("Another item with this name already exists."),
    ).toBeVisible();
    await expect(dialog).toBeVisible();
  });

  test("an article can't take a reserved slug", async ({ page }) => {
    await page.goto("/dashboard/articles/new");
    await page
      .getByRole("textbox", { name: "Title" })
      .fill(unique("E2E Article"));
    await page.getByRole("textbox", { name: "Slug" }).fill("search");
    await page
      .getByRole("textbox", { name: "Description" })
      .fill("An article that must not shadow /search.");
    await page.getByRole("button", { name: "Create article" }).click();

    await expect(
      page.getByText("This slug is used by another page."),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/dashboard\/articles\/new$/);
  });

  const viewerPage = async (browser: Browser) => {
    // A fresh context: the editor's storage state must not leak into it.
    const context = await browser.newContext({ storageState: undefined });
    const page = await context.newPage();
    await page.goto("/login");
    // test3 is otherwise unused, so posting comments can't disturb other specs.
    await logIn(page, { email: "test3@mail.com", password: "Test1234." });
    await page.waitForURL((url) => url.pathname === "/");
    return page;
  };

  test("deleting a comment in the dashboard removes it from the recipe", async ({
    page,
    browser,
  }) => {
    const comment = unique("E2E comment");
    const viewer = await viewerPage(browser);

    await viewer.goto("/recipe/gyoza");
    await viewer.getByRole("textbox", { name: "Add a comment" }).fill(comment);
    await viewer.getByRole("button", { name: "Post comment" }).click();
    await expect(viewer.getByText(comment)).toBeVisible();

    await openRowMenu(page, "comments", comment);
    await page.getByRole("menuitem", { name: "Delete comment" }).click();
    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Delete" })
      .click();
    await expect(
      page.getByRole("row", { name: new RegExp(comment) }),
    ).toHaveCount(0);

    await viewer.reload();
    await expect(
      viewer.getByRole("heading", { name: /^Comments/ }),
    ).toBeVisible();
    await expect(viewer.getByText(comment)).toHaveCount(0);
    await viewer.context().close();
  });

  test("sending an email to a user validates the form", async ({ page }) => {
    await openRowMenu(page, "users", "test3@mail.com");
    await page.getByRole("menuitem", { name: "Send email" }).click();

    const dialog = page.getByRole("dialog");
    const subject = dialog.getByRole("textbox", { name: "Subject" });
    const message = dialog.getByRole("textbox", { name: "Message" });
    const send = dialog.getByRole("button", { name: "Send email" });

    await subject.fill(" ");
    await message.fill(" \n ");
    await send.click();
    await expect(dialog.getByText("Subject is required.")).toBeVisible();
    await expect(dialog.getByText("Message is required.")).toBeVisible();

    await subject.fill("x".repeat(257));
    await message.fill("x".repeat(5001));
    await send.click();
    await expect(
      dialog.getByText("Subject must be at most 256 characters."),
    ).toBeVisible();
    await expect(
      dialog.getByText("Message must be at most 5000 characters."),
    ).toBeVisible();

    await subject.fill(unique("E2E Email"));
    await message.fill("Hello <b>there</b>,\n\nThanks for cooking with us.");
    await send.click();
    await expect(page.getByText("Email sent to Marcella Huels.")).toBeVisible();
    await expect(dialog).toBeHidden();
  });
});
