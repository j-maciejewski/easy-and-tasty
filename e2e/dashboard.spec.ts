import { expect, test } from "@playwright/test";

import {
  createRecipe,
  EDITOR_STORAGE_STATE,
  fillSearch,
  logIn,
  VIEWER,
} from "./fixtures";

test.describe("as an editor", () => {
  test.use({ storageState: EDITOR_STORAGE_STATE });

  test("editor creates and publishes a recipe", async ({ page, context }) => {
    // Unique per run, so the spec can be re-run against the same database.
    const title = `Smoke Test Lentil Soup ${Date.now()}`;

    await createRecipe(page, title);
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

  for (const { path, ready } of [
    { path: "/dashboard", ready: { role: "tab", name: "Recipes" } },
    {
      path: "/dashboard/recipes",
      ready: { role: "searchbox", name: "Search recipes" },
    },
    {
      path: "/dashboard/articles",
      ready: { role: "searchbox", name: "Search articles" },
    },
    {
      path: "/dashboard/categories",
      ready: { role: "searchbox", name: "Search categories" },
    },
    {
      path: "/dashboard/cuisines",
      ready: { role: "searchbox", name: "Search cuisines" },
    },
    {
      path: "/dashboard/navigation",
      ready: { role: "button", name: "New item" },
    },
    {
      path: "/dashboard/users",
      ready: { role: "searchbox", name: "Search users" },
    },
    {
      path: "/dashboard/comments",
      ready: { role: "searchbox", name: "Search comments" },
    },
    {
      path: "/dashboard/media",
      ready: { role: "searchbox", name: "Search files" },
    },
    {
      path: "/dashboard/tracking",
      ready: { role: "heading", name: "Reader insights" },
    },
  ] as const) {
    test(`${path} loads`, async ({ page }) => {
      await page.goto(path);
      await expect(
        page.getByRole("main").getByRole(ready.role, { name: ready.name }),
      ).toBeVisible();
    });
  }

  test("recipes table search filters rows", async ({ page }) => {
    await page.goto("/dashboard/recipes");
    await fillSearch(page, "Search recipes", "gyoza");

    await expect(page).toHaveURL(/[?&]q=gyoza/);
    const rows = page
      .getByRole("table")
      .getByRole("rowgroup")
      .nth(1)
      .getByRole("row");
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText("Gyoza");
  });
});

test("anonymous visitors are sent to log in", async ({ page }) => {
  await page.goto("/dashboard/recipes");
  await expect(page).toHaveURL(/\/login\?from=%2Fdashboard%2Frecipes$/);
});

test("viewers can't open the dashboard", async ({ page }) => {
  await page.goto("/login");
  await logIn(page, VIEWER);
  await page.waitForURL((url) => url.pathname === "/");

  await page.goto("/dashboard/recipes");
  await expect(page).toHaveURL((url) => url.pathname === "/");
  await expect(
    page.getByRole("main").getByRole("searchbox", { name: "Search recipes" }),
  ).toHaveCount(0);
});
