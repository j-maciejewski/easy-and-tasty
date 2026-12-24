import { expect, type Page, test } from "@playwright/test";

import { connectDb } from "./db";
import {
  EDITOR_STORAGE_STATE,
  logIn,
  VIEWER,
  VIEWER_STORAGE_STATE,
} from "./fixtures";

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

// Each test has its own recipe and collection names, so they can share the viewer
test.describe("bookmark collections", { tag: "@advanced" }, () => {
  test.use({ storageState: VIEWER_STORAGE_STATE });

  let sql: ReturnType<typeof connectDb>;
  let suffix: string;

  test.beforeAll(() => {
    sql = connectDb();
  });
  test.afterAll(() => sql.end());
  test.beforeEach(() => {
    suffix = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  });
  test.afterEach(async () => {
    await sql`delete from "easy-and-tasty_collection" where name ilike ${`%${suffix}%`}`;
  });

  const removeBookmark = (slug: string) => sql`
    delete from "easy-and-tasty_recipe_bookmark" using "easy-and-tasty_user" u, "easy-and-tasty_recipe" r
    where user_id = u.id and recipe_id = r.id and u.email = ${VIEWER.email} and r.slug = ${slug}`;

  /** Saves the recipe for the viewer, and in new collections with these names */
  const saveRecipe = async (slug: string, names: string[]) => {
    await removeBookmark(slug);
    const [bookmark] = await sql<{ id: number }[]>`
      insert into "easy-and-tasty_recipe_bookmark" (user_id, recipe_id)
      select u.id, r.id from "easy-and-tasty_user" u, "easy-and-tasty_recipe" r
      where u.email = ${VIEWER.email} and r.slug = ${slug}
      returning id`;
    for (const name of names) {
      const id = await createCollection(name);
      await sql`
        insert into "easy-and-tasty_collection_bookmark" (collection_id, bookmark_id)
        values (${id}, ${bookmark!.id})`;
    }
  };

  const createCollection = async (name: string) => {
    const [collection] = await sql<{ id: number }[]>`
      insert into "easy-and-tasty_collection" (user_id, name)
      select id, ${name} from "easy-and-tasty_user" where email = ${VIEWER.email}
      returning id`;
    return collection!.id;
  };

  const getFilter = (page: Page, name: string) =>
    page
      .getByRole("group", { name: "Collections" })
      .getByRole("button", { name });
  const getCard = (page: Page, title: string) =>
    page.getByRole("main").getByRole("heading", { name: title });
  const getPicker = (page: Page) =>
    page.getByRole("dialog", { name: "Add to a collection" });

  test("a saved recipe goes into a new collection from its page", async ({
    page,
  }) => {
    await removeBookmark("hummus");
    const name = `Weeknight ${suffix}`;

    await page.goto("/recipe/hummus");
    const addButton = page.getByRole("button", { name: "Add to a collection" });
    const save = page.getByRole("button", { name: "Bookmark recipe" });
    await expect(save).toBeVisible();
    await expect(addButton).toBeHidden();
    await save.click();
    await addButton.click();
    const picker = getPicker(page);
    await picker.getByLabel("New collection name").fill(name);
    await picker.getByRole("button", { name: "Create" }).click();
    await expect(picker.getByRole("checkbox", { name })).toBeChecked();
    await page.keyboard.press("Escape");
    await expect(addButton).toBeFocused();

    await page.goto("/bookmarks");
    await getFilter(page, name).click();
    await expect(getCard(page, "Hummus")).toBeVisible();

    await removeBookmark("hummus");
  });

  test("collection names are unique per reader", async ({ page }) => {
    const taken = `Weeknight ${suffix}`;
    const name = `Christmas ${suffix}`;
    await saveRecipe("granola", [taken]);

    await page.goto("/bookmarks");
    await page.getByRole("button", { name: "New collection" }).click();
    const create = page.getByRole("dialog", { name: "New collection" });
    await create.getByLabel("New collection name").fill(taken.toUpperCase());
    await create.getByRole("button", { name: "Create" }).click();
    await expect(create.getByRole("alert")).toHaveText(
      "You already have a collection with this name.",
    );
    await create.getByLabel("New collection name").fill(name);
    await create.getByRole("button", { name: "Create" }).click();
    await expect(getFilter(page, name)).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText("Nothing in here yet")).toBeVisible();

    await removeBookmark("granola");
  });

  test("a recipe can be in several collections and leave one of them", async ({
    page,
  }) => {
    const weeknight = `Weeknight ${suffix}`;
    const christmas = `Christmas ${suffix}`;
    await saveRecipe("falafel", [weeknight]);
    await createCollection(christmas);

    await page.goto("/bookmarks");
    await getFilter(page, weeknight).click();
    await page.getByRole("button", { name: "Collections for Falafel" }).click();
    const picker = getPicker(page);
    await picker.getByRole("checkbox", { name: christmas }).click();
    await expect(
      picker.getByRole("checkbox", { name: christmas }),
    ).toBeChecked();
    await picker.getByRole("checkbox", { name: weeknight }).click();
    await page.keyboard.press("Escape");
    await expect(getCard(page, "Falafel")).toBeHidden();
    await getFilter(page, christmas).click();
    await expect(getCard(page, "Falafel")).toBeVisible();

    await removeBookmark("falafel");
  });

  test("another reader can't see or change a collection", async ({
    playwright,
    baseURL,
  }) => {
    const name = `Christmas ${suffix}`;
    const id = await createCollection(name);

    const other = await playwright.request.newContext({
      baseURL,
      storageState: EDITOR_STORAGE_STATE,
    });
    const list = await other.get("/api/trpc/authenticated.collection.list");
    expect(list.ok()).toBe(true);
    expect(await list.text()).not.toContain(name);
    for (const [procedure, json] of [
      ["rename", { id, name: "Taken over" }],
      ["delete", id],
      ["setRecipe", { collectionId: id, recipeId: 1, included: true }],
    ] as const) {
      const response = await other.post(
        `/api/trpc/authenticated.collection.${procedure}`,
        { data: { json } },
      );
      expect(response.status(), procedure).toBe(404);
    }
    await other.dispose();
  });

  test("renaming and deleting a collection keep its recipes saved", async ({
    page,
  }) => {
    const name = `Christmas ${suffix}`;
    await saveRecipe("borscht", [name]);

    await page.goto("/bookmarks");
    await getFilter(page, name).click();
    await page.getByRole("button", { name: "Rename" }).click();
    const rename = page.getByRole("dialog", { name: "Rename collection" });
    await rename.getByLabel("Name").fill(`${name} dinner`);
    await rename.getByRole("button", { name: "Rename" }).click();
    await expect(getCard(page, `${name} dinner`)).toBeVisible();

    await page.getByRole("button", { name: "Delete" }).click();
    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Delete" })
      .click();
    await expect(page.getByText("Collection deleted")).toBeVisible();
    await expect(getFilter(page, name)).toBeHidden();
    await expect(getCard(page, "Borscht")).toBeVisible();

    await removeBookmark("borscht");
  });

  test("un-saving a recipe takes it out of its collections, even if saved again", async ({
    page,
  }) => {
    const name = `Weeknight ${suffix}`;
    await saveRecipe("churros", [name]);

    await page.goto("/recipe/churros");
    const addButton = page.getByRole("button", { name: "Add to a collection" });
    await expect(addButton).toBeVisible();
    await page.getByRole("button", { name: "Remove recipe bookmark" }).click();
    await expect(page.getByText("Bookmark removed")).toBeVisible();
    await expect(addButton).toBeHidden();
    await page.getByRole("button", { name: "Bookmark recipe" }).click();
    await addButton.click();
    await expect(
      getPicker(page).getByRole("checkbox", { name }),
    ).not.toBeChecked();

    await removeBookmark("churros");
  });
});
