import { type Browser, expect, type Page, test } from "@playwright/test";

import {
  createRecipe,
  EDITOR_STORAGE_STATE,
  fillSearch,
  logIn,
  OWNER_STORAGE_STATE,
} from "./fixtures";

// Tests here write to the database, so every name is unique per run and no
// test changes seeded rows that other specs read.
test.describe("dashboard", { tag: "@advanced" }, () => {
  test.use({ storageState: OWNER_STORAGE_STATE });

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
    await page.getByRole("combobox", { name: "Budget" }).click();
    await page.getByRole("option", { name: "Pricey" }).click();
    // The creation toast still covers the button, so submit by keyboard
    // instead of waiting ~4 s for it to time out.
    await page.getByRole("button", { name: "Save changes" }).press("Enter");
    await expect(page.getByText("Recipe was modified.")).toBeVisible();

    await page.goto(`/recipe/${recipeSlug(title)}`);
    await expect(
      page.getByText("Now with extra smoked paprika."),
    ).toBeVisible();
    await expect(
      page.getByRole("definition").filter({ hasText: "pricey" }),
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

  test("saving over someone else's change is refused and keeps the text", async ({
    page,
  }) => {
    const title = unique("E2E Contested Soup");
    await createRecipe(page, title);
    const editorUrl = page.url();
    const description = page.getByRole("textbox", { name: "Description" });
    const save = page.getByRole("button", { name: "Save changes" });

    // Two saves in a row from one open form don't conflict with each other.
    for (const text of ["First edit.", "Second edit."]) {
      await description.fill(text);
      await save.press("Enter");
      await expect(save).toBeDisabled();
      await expect(page.getByText("Unsaved changes")).toBeHidden();
    }
    await expect(page.getByText("Recipe was modified.")).toHaveCount(2);

    const other = await page.context().newPage();
    await openRowMenu(other, "recipes", title);
    await other.getByRole("menuitem", { name: "Unpublish Recipe" }).click();
    await other
      .getByRole("alertdialog")
      .getByRole("button", { name: "Unpublish" })
      .click();
    await expect(other.getByText("Recipe was unpublished.")).toBeVisible();

    await description.fill("Typed before noticing.");
    await save.press("Enter");
    await expect(
      page.getByText("Someone else changed this recipe"),
    ).toBeVisible();
    await expect(description).toHaveValue("Typed before noticing.");

    await other.goto(editorUrl);
    await expect(
      other.getByRole("switch", { name: "Publish" }),
    ).not.toBeChecked();
    await expect(
      other.getByRole("textbox", { name: "Description" }),
    ).toHaveValue("Second edit.");
  });

  test("a duplicated recipe can be created right away", async ({ page }) => {
    const title = unique("E2E Copied Soup");
    await createRecipe(page, title, { publish: false });

    await openRowMenu(page, "recipes", title);
    await page.getByRole("menuitem", { name: "Duplicate Recipe" }).click();
    await expect(page.getByRole("combobox", { name: "Budget" })).toHaveText(
      "Cheap",
    );
    await page.getByRole("button", { name: "Create recipe" }).click();
    await expect(
      page.getByRole("heading", { name: `${title} (copy)`, level: 1 }),
    ).toBeVisible();
  });

  test("diet labels are saved, shown and duplicated", async ({ page }) => {
    const title = unique("E2E Vegan Soup");
    await createRecipe(page, title);

    await page.getByRole("checkbox", { name: "Vegan" }).click();
    await expect(
      page.getByRole("checkbox", { name: "Vegetarian" }),
    ).toBeChecked();
    await page.getByRole("button", { name: "Save changes" }).press("Enter");
    await expect(page.getByText("Recipe was modified.")).toBeVisible();

    await page.goto(`/recipe/${recipeSlug(title)}`);
    await expect(
      page.getByRole("list", { name: "Diet" }).getByRole("listitem"),
    ).toHaveText(["Vegetarian", "Vegan", "Dairy-free"]);

    await openRowMenu(page, "recipes", title);
    await page.getByRole("menuitem", { name: "Duplicate Recipe" }).click();
    await expect(page.getByRole("checkbox", { name: "Vegan" })).toBeChecked();
  });

  test("prep and cook time fit in the total, are published and copied", async ({
    page,
  }) => {
    const title = unique("E2E Timed Soup");
    await createRecipe(page, title);
    const prep = page.getByRole("spinbutton", { name: "Prep time (min)" });
    const cook = page.getByRole("spinbutton", { name: "Cook time (min)" });
    const save = page.getByRole("button", { name: "Save changes" });
    const error = page.getByText("Total time can't be shorter than prep");

    await prep.fill("10");
    await cook.fill("16");
    await save.press("Enter");
    await expect(error).toBeVisible();

    await cook.fill("0");
    await expect(error).toBeHidden();
    await save.press("Enter");
    await expect(page.getByText("Recipe was modified.")).toBeVisible();

    await openRowMenu(page, "recipes", title);
    await page.getByRole("menuitem", { name: "Duplicate Recipe" }).click();
    await expect(prep).toHaveValue("10");
    await expect(cook).toHaveValue("0");

    await page.goto(`/recipe/${recipeSlug(title)}`);
    await expect(page.getByText("10 min prep, no cooking")).toBeVisible();
  });

  test.describe("without the service worker", () => {
    // It shows a returning visitor the page they saw last time first
    test.use({ serviceWorkers: "block" });

    test("editing a recipe's ingredients updates its ingredient pages", async ({
      page,
    }) => {
      const title = unique("E2E Ingredient Soup");
      await createRecipe(page, title);
      const recipeLink = page.locator(`a[href="/recipe/${recipeSlug(title)}"]`);

      await page.goto("/ingredients/lentils");
      await expect(recipeLink.first()).toBeVisible();

      await openRowMenu(page, "recipes", title);
      await page.getByRole("menuitem", { name: "Edit Recipe" }).click();
      await page
        .getByRole("tabpanel", { name: "Write" })
        .getByRole("textbox")
        .fill(
          "### Ingredients:\n- 200 g okra\n- 400 ml coconut milk\n\n### Steps:\n1. Simmer for 20 minutes.",
        );
      await page.getByRole("button", { name: "Save changes" }).press("Enter");
      await expect(page.getByText("Recipe was modified.")).toBeVisible();

      await page.goto("/ingredients/okra");
      await expect(recipeLink.first()).toBeVisible();
      await page.goto("/ingredients/lentils");
      await expect(
        page.getByRole("heading", { name: "Lentils", level: 1 }),
      ).toBeVisible();
      await expect(recipeLink).toHaveCount(0);
    });
  });

  test("closing a dialog or leaving a page with unsaved edits asks first", async ({
    page,
  }) => {
    await page.goto("/dashboard/navigation");
    const confirm = page.getByRole("alertdialog", {
      name: "Discard unsaved changes?",
    });
    const dialog = page.getByRole("dialog", { name: "Add navigation item" });
    const label = dialog.getByRole("textbox", { name: "Label" });

    await page.getByRole("button", { name: "New item" }).click();
    await label.fill("Unsaved item");
    await page.keyboard.press("Escape");
    await confirm.getByRole("button", { name: "Keep editing" }).click();
    await expect(label).toHaveValue("Unsaved item");
    await dialog.getByRole("button", { name: "Create" }).click();
    await expect(dialog).toBeHidden();

    await page.getByRole("link", { name: "Recipes", exact: true }).click();
    await confirm.getByRole("button", { name: "Discard" }).click();
    await page.waitForURL("**/dashboard/recipes");
  });

  test("an editor opened again starts from the saved version", async ({
    page,
  }) => {
    const recipe = unique("E2E Reopened Soup");
    const title = page.getByRole("textbox", { name: "Title" });
    const cancel = page.getByRole("button", { name: "Cancel" });

    await createRecipe(page, recipe, { publish: false });
    // The toast covers the button
    await cancel.press("Enter");
    await page.getByRole("button", { name: "New", exact: true }).click();
    await expect(title).toHaveValue("");

    await cancel.click();
    await openRowMenu(page, "recipes", recipe);
    await page.getByRole("menuitem", { name: "Edit Recipe" }).click();
    await title.fill("Discarded title");
    await cancel.click();
    await page.getByRole("button", { name: "Discard" }).click();
    await page
      .getByRole("row", { name: new RegExp(recipe) })
      .getByRole("button", { name: "Open menu" })
      .click();
    await page.getByRole("menuitem", { name: "Edit Recipe" }).click();
    await expect(title).toHaveValue(recipe);
  });

  test("nothing can be typed into a new recipe while it is being created", async ({
    page,
  }) => {
    let release = () => {};
    const isReleased = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route(/recipe\.addRecipe/, async (route) => {
      await isReleased;
      await route.continue();
    });

    const sent = page.waitForRequest(/recipe\.addRecipe/);
    const created = createRecipe(page, unique("E2E Slow Soup"));
    await sent;
    const description = page.locator('textarea[name="description"]');
    // Its own page replaces the form once it's created, so the text would be lost
    await expect(description.locator("xpath=ancestor::*[@inert]")).toHaveCount(
      1,
    );

    release();
    await created;
  });

  test("leaving a half-written newsletter asks first", async ({ page }) => {
    await page.goto("/dashboard/emails/newsletter");
    const subject = page.getByRole("textbox", { name: "Subject" });
    await subject.fill("Autumn soups");
    await page.getByRole("link", { name: "Recipes", exact: true }).click();
    await page
      .getByRole("alertdialog", { name: "Discard unsaved changes?" })
      .getByRole("button", { name: "Keep editing" })
      .click();
    await expect(subject).toHaveValue("Autumn soups");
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
    // A fresh context: the admin's storage state must not leak into it.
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

    await viewer.goto("/recipe/gyoza#comments");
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

  test("dashboard actions show up in the audit log", async ({ page }) => {
    // Five dashboard round trips before the checks.
    test.slow();
    const title = unique("E2E Audited Soup");
    await createRecipe(page, title);
    const recipePath = new URL(page.url()).pathname;
    const recipeId = recipePath.split("/").pop();

    await page
      .getByRole("textbox", { name: "Description" })
      .fill("Audited smoked paprika.");
    await page.getByRole("button", { name: "Save changes" }).press("Enter");
    await expect(page.getByText("Recipe was modified.")).toBeVisible();

    await openRowMenu(page, "recipes", title);
    await page.getByRole("menuitem", { name: "Unpublish Recipe" }).click();
    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Unpublish" })
      .click();
    await expect(page.getByText("Recipe was unpublished.")).toBeVisible();

    const category = unique("E2E Audited Category");
    await page.goto("/dashboard/categories");
    await page.getByRole("button", { name: "New" }).click();
    const dialog = page.getByRole("dialog", { name: "New category" });
    await dialog.getByRole("textbox", { name: "Name" }).fill(category);
    await dialog
      .getByRole("textbox", { name: "Description" })
      .fill("Audited category description.");
    await dialog.getByRole("button", { name: "Create category" }).click();
    await expect(page.getByText("Category was added.")).toBeVisible();

    // Other specs write in parallel, so show plenty of rows.
    await page.goto("/dashboard/audit?entity=recipe&limit=100");
    const main = page.getByRole("main");
    const recipeLink = { name: `Recipe "${title}"` };
    for (const action of ["recipe.addRecipe", "recipe.editRecipe"]) {
      const row = main
        .getByRole("row")
        .filter({ hasText: action })
        .filter({ has: page.getByRole("link", recipeLink) });
      await expect(row).toHaveCount(1);
      await expect(row).toContainText("Allen Brown");
      await expect(row.getByRole("link", recipeLink)).toHaveAttribute(
        "href",
        recipePath,
      );
    }
    const unpublished = main
      .getByRole("row")
      .filter({ hasText: "recipe.unpublishRecipe" })
      .filter({ hasText: `Recipe #${recipeId}` });
    await expect(unpublished).toHaveCount(1);
    await expect(unpublished).toContainText("Allen Brown");
    await expect(
      unpublished.getByRole("link", { name: `Recipe #${recipeId}` }),
    ).toHaveAttribute("href", recipePath);

    // Bodies and descriptions never reach the log.
    const expectNoContent = async () => {
      for (const text of [
        "200 g red lentils",
        "A quick red lentil soup.",
        "Audited smoked paprika.",
        "Audited category description.",
      ])
        await expect(main.getByText(text)).toHaveCount(0);
    };
    await expectNoContent();

    await page.goto("/dashboard/audit?entity=category&limit=100");
    const categoryRow = main
      .getByRole("row")
      .filter({ hasText: `Category "${category}"` });
    await expect(categoryRow).toContainText("category.addCategory");
    await expect(categoryRow).toContainText("Allen Brown");
    await expect(categoryRow.getByRole("link")).toHaveCount(0);
    await expectNoContent();
  });
});

test.describe("menus as an editor", { tag: "@advanced" }, () => {
  test.use({ storageState: EDITOR_STORAGE_STATE });

  test("an editor publishes a menu and a visitor sees it by course", async ({
    page,
    browser,
  }) => {
    const title = `E2E Menu ${Date.now()}`;
    await page.goto("/dashboard/menus/new");
    await page.getByRole("textbox", { name: "Title" }).fill(title);
    await page
      .getByRole("textbox", { name: "Description" })
      .fill("Two dishes for a quiet evening.");

    await page.getByRole("button", { name: "Add recipes" }).click();
    const picker = page.getByRole("dialog", { name: "Add recipes" });
    for (const recipe of ["Tiramisu", "Risotto"]) {
      await picker.getByRole("searchbox").fill(recipe);
      await picker.getByRole("button", { name: recipe, exact: true }).click();
    }
    await picker.getByRole("button", { name: "Done" }).click();

    await page.getByRole("combobox", { name: "Course for Tiramisu" }).click();
    await page.getByRole("option", { name: "Desserts" }).click();
    await page.getByRole("switch", { name: "Publish" }).click();
    await page.getByRole("button", { name: "Create menu" }).click();
    await expect(page.getByText("Menu was added.")).toBeVisible();
    await expect(page).toHaveURL(/\/dashboard\/menus\/\d+/);

    const visitor = await browser.newContext({
      storageState: { cookies: [], origins: [] },
    });
    const site = await visitor.newPage();
    await site.goto("/menus");
    await site.getByRole("link", { name: title }).click();
    await expect(
      site.getByRole("heading", { name: title, level: 1 }),
    ).toBeVisible();
    await expect(
      site.getByRole("main").getByRole("heading", { level: 2 }),
    ).toHaveText(["Starters", "Desserts"]);
    await expect(site.getByRole("link", { name: /Tiramisu/ })).toBeVisible();
    expect((await site.goto("/menus/no-such-menu"))?.status()).toBe(404);
    await visitor.close();
  });
});
