import { expect, test } from "@playwright/test";

import { EDITOR_STORAGE_STATE, logIn, VIEWER } from "./fixtures";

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

  test("viewer sorts a saved recipe into private collections", async ({
    page,
    browser,
  }) => {
    const recipe = { slug: "hummus", title: "Hummus" };
    const suffix = Date.now().toString(36);
    const weeknight = `Weeknight ${suffix}`;
    const christmas = `Christmas ${suffix}`;
    const main = page.getByRole("main");
    const card = main.getByRole("heading", { name: recipe.title });
    const filter = (name: string) =>
      page
        .getByRole("group", { name: "Collections" })
        .getByRole("button", { name });
    const picker = page.getByRole("dialog", { name: "Add to a collection" });

    await page.goto("/login");
    await logIn(page, VIEWER);
    await page.waitForURL((url) => url.pathname === "/");

    // Save, then create a collection for the recipe from its page
    await page.goto(`/recipe/${recipe.slug}`);
    const addButton = page.getByRole("button", { name: "Add to a collection" });
    await expect(addButton).toBeHidden();
    await page.getByRole("button", { name: "Bookmark recipe" }).click();
    await addButton.click();
    await picker.getByLabel("New collection name").fill(weeknight);
    await picker.getByRole("button", { name: "Create" }).click();
    await expect(
      picker.getByRole("checkbox", { name: weeknight }),
    ).toBeChecked();
    await page.keyboard.press("Escape");
    await expect(addButton).toBeFocused();

    // Create an empty one on the bookmarks page; names are unique per reader
    await page.goto("/bookmarks");
    await page.getByRole("button", { name: "New collection" }).click();
    const create = page.getByRole("dialog", { name: "New collection" });
    await create
      .getByLabel("New collection name")
      .fill(weeknight.toUpperCase());
    await create.getByRole("button", { name: "Create" }).click();
    await expect(create.getByRole("alert")).toHaveText(
      "You already have a collection with this name.",
    );
    await create.getByLabel("New collection name").fill(christmas);
    await create.getByRole("button", { name: "Create" }).click();
    await expect(filter(christmas)).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText("Nothing in here yet")).toBeVisible();

    // A recipe can be in several collections, and leave one of them
    await filter(weeknight).click();
    await page
      .getByRole("button", { name: `Collections for ${recipe.title}` })
      .click();
    await picker.getByRole("checkbox", { name: christmas }).click();
    await expect(
      picker.getByRole("checkbox", { name: christmas }),
    ).toBeChecked();
    await picker.getByRole("checkbox", { name: weeknight }).click();
    await page.keyboard.press("Escape");
    await expect(card).toBeHidden();
    await filter(christmas).click();
    await expect(card).toBeVisible();

    // Another signed-in reader can't see or change it
    const list = await page.request.get(
      "/api/trpc/authenticated.collection.list",
    );
    const { id } = (
      (await list.json()).result.data.json as { id: number; name: string }[]
    ).find(({ name }) => name === christmas)!;
    const other = await browser.newContext({
      storageState: EDITOR_STORAGE_STATE,
    });
    const otherList = await other.request.get(
      "/api/trpc/authenticated.collection.list",
    );
    expect(otherList.ok()).toBe(true);
    expect(await otherList.text()).not.toContain(christmas);
    for (const [procedure, json] of [
      ["rename", { id, name: "Taken over" }],
      ["delete", id],
      ["setRecipe", { collectionId: id, recipeId: 1, included: true }],
    ] as const) {
      const response = await other.request.post(
        `/api/trpc/authenticated.collection.${procedure}`,
        { data: { json } },
      );
      expect(response.status(), procedure).toBe(404);
    }
    await other.close();

    await page.getByRole("button", { name: "Rename" }).click();
    const rename = page.getByRole("dialog", { name: "Rename collection" });
    await rename.getByLabel("Name").fill(`${christmas} dinner`);
    await rename.getByRole("button", { name: "Rename" }).click();
    await expect(
      main.getByRole("heading", { name: `${christmas} dinner` }),
    ).toBeVisible();

    // Deleting a collection keeps its recipes saved
    const deleteSelected = async () => {
      await page.getByRole("button", { name: "Delete" }).click();
      await page
        .getByRole("alertdialog")
        .getByRole("button", { name: "Delete" })
        .click();
      await expect(page.getByText("Collection deleted")).toBeVisible();
    };
    await deleteSelected();
    await expect(filter(christmas)).toBeHidden();
    await expect(card).toBeVisible();

    // Un-saving takes the recipe out of its collections, even if saved again
    await page
      .getByRole("button", { name: `Collections for ${recipe.title}` })
      .click();
    await picker.getByRole("checkbox", { name: weeknight }).click();
    await page.keyboard.press("Escape");
    await expect(filter(`${weeknight} 1`)).toBeVisible();
    await page.goto(`/recipe/${recipe.slug}`);
    await page.getByRole("button", { name: "Remove recipe bookmark" }).click();
    await expect(page.getByText("Bookmark removed")).toBeVisible();
    await expect(addButton).toBeHidden();
    await page.getByRole("button", { name: "Bookmark recipe" }).click();
    await addButton.click();
    await expect(
      picker.getByRole("checkbox", { name: weeknight }),
    ).not.toBeChecked();
    await page.keyboard.press("Escape");

    // Undo, so the viewer starts clean on the next run
    await page.getByRole("button", { name: "Remove recipe bookmark" }).click();
    await expect(addButton).toBeHidden();
    await expect(page.getByText("Bookmark removed")).toBeVisible();
    await page.goto("/bookmarks");
    await filter(weeknight).click();
    await deleteSelected();
  });
});
