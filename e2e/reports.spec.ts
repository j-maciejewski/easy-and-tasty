import { type Browser, expect, type Page, test } from "@playwright/test";

import { connectDb } from "./db";
import {
  EDITOR_STORAGE_STATE,
  fillSearch,
  logIn,
  OWNER_STORAGE_STATE,
  VIEWER,
} from "./fixtures";

const RECIPE = "kuku-sabzi";

test.describe("recipe reports", { tag: "@advanced" }, () => {
  let sql: ReturnType<typeof connectDb>;

  test.beforeAll(() => {
    sql = connectDb();
  });
  test.afterAll(() => sql.end());

  const unique = (prefix: string) =>
    `${prefix} ${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  // Reports are limited per IP, so each test sends its own
  const visitorIp = () =>
    `10.${[0, 0, 0].map(() => Math.floor(Math.random() * 256)).join(".")}`;

  const openAs = async (browser: Browser, storageState?: string) => {
    const context = await browser.newContext({
      storageState,
      extraHTTPHeaders: { "x-forwarded-for": visitorIp() },
    });
    return context.newPage();
  };

  const openForm = async (page: Page) => {
    const button = page.getByRole("button", { name: "Report a mistake" });
    const dialog = page.getByRole("dialog", { name: "Report a mistake" });
    await expect(async () => {
      if (!(await dialog.isVisible())) await button.press("Enter");
      await expect(dialog).toBeVisible({ timeout: 2000 });
    }).toPass();
    return { button, dialog };
  };

  test("a signed-out reader reports a mistake and an editor resolves it", async ({
    browser,
  }) => {
    const message = unique("<b>E2E</b> too much salt");

    const reader = await openAs(browser);
    await reader.goto(`/recipe/${RECIPE}`);
    const { button, dialog } = await openForm(reader);
    const box = dialog.getByRole("textbox", { name: "What's wrong?" });
    await expect(box).toBeFocused();
    await dialog.getByRole("button", { name: "Send report" }).click();
    await expect(dialog.getByRole("alert")).toHaveText("Tell us what's wrong.");

    await box.fill(message);
    await dialog.getByRole("combobox", { name: /^Kind of mistake/ }).click();
    await reader.getByRole("option", { name: "Wrong amount" }).click();
    await dialog.getByRole("button", { name: "Send report" }).click();
    await expect(reader.getByText("Thanks! Our editors")).toBeVisible();
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
    await reader.context().close();

    const editor = await openAs(browser, EDITOR_STORAGE_STATE);
    await editor.goto("/dashboard/reports");
    // Its name ends with the number of open reports
    await expect(
      editor.getByRole("link", { name: /^Reports \d+$/ }),
    ).toBeVisible();
    await fillSearch(editor, "Search reports", message);
    // Markup shows up as typed
    const row = editor.getByRole("row").filter({ hasText: message });
    await expect(row).toContainText("Wrong amount");
    await expect(row).toContainText("Open");
    await expect(row.getByRole("link", { name: /^View / })).toHaveAttribute(
      "href",
      `/recipe/${RECIPE}`,
    );
    await expect(row.getByRole("link", { name: /^Edit / })).toHaveAttribute(
      "href",
      /^\/dashboard\/recipes\/\d+/,
    );

    await row.getByRole("button", { name: "Open menu" }).click();
    await editor.getByRole("menuitem", { name: "Mark as resolved" }).click();
    await expect(editor.getByText("Report was resolved.")).toBeVisible();
    await expect(row).toContainText("Resolved");

    const filter = editor.getByRole("combobox", { name: "Filter by status" });
    await filter.click();
    await editor.getByRole("option", { name: "Open" }).click();
    await expect(row).toHaveCount(0);
    await filter.click();
    await editor.getByRole("option", { name: "Resolved" }).click();
    await row.getByRole("button", { name: "Open menu" }).click();
    await editor.getByRole("menuitem", { name: "Reopen" }).click();
    await expect(editor.getByText("Report was reopened.")).toBeVisible();
    await expect(row).toHaveCount(0);

    await editor.goto(
      `/dashboard/reports?q=${encodeURIComponent(message)}&status=open`,
    );
    await row.getByRole("button", { name: "Open menu" }).click();
    await editor.getByRole("menuitem", { name: "Delete report" }).click();
    await editor
      .getByRole("alertdialog")
      .getByRole("button", { name: "Delete" })
      .click();
    await expect(editor.getByText("Report was deleted.")).toBeVisible();
    await expect(row).toHaveCount(0);
    await editor.context().close();
  });

  test("the limit is per visitor and bots are ignored", async ({ request }) => {
    const [recipe] = await sql<{ id: number }[]>`
      select id from "easy-and-tasty_recipe" where slug = ${RECIPE}`;
    const message = unique("E2E limit");
    const headers = { "x-forwarded-for": visitorIp() };
    const send = async (json: object, from = headers) =>
      (
        await request.post("/api/trpc/public.report.reportRecipe", {
          headers: from,
          data: { json: { recipeId: recipe!.id, message, ...json } },
        })
      ).status();

    expect(await send({ website: "https://spam.example" })).toBe(200);
    for (let sent = 0; sent < 10; sent++) expect(await send({})).toBe(200);
    expect(await send({})).toBe(429);
    expect(await send({}, { "x-forwarded-for": visitorIp() })).toBe(200);

    const deleted = await sql`
      delete from "easy-and-tasty_recipe_report" where message = ${message}`;
    expect(deleted.count).toBe(11);
  });

  test("deleting a recipe deletes its reports", async ({ browser }) => {
    const title = unique("E2E reported recipe");
    const [recipe] = await sql<{ id: number }[]>`
      insert into "easy-and-tasty_recipe"
        (title, slug, description, difficulty, image, content, servings, time)
      values (${title}, ${title.toLowerCase().replaceAll(" ", "-")}, 'Test', 'easy', '', 'Test', 1, 1)
      returning id`;
    await sql`
      insert into "easy-and-tasty_recipe_report" (recipe_id, message)
      values (${recipe!.id}, 'Reported')`;

    const owner = await openAs(browser, OWNER_STORAGE_STATE);
    const response = await owner.request.post(
      "/api/trpc/authorized.recipe.bulkDelete",
      { data: { json: { ids: [recipe!.id] } } },
    );
    expect(response.status()).toBe(200);
    expect(
      await sql`
        select 1 from "easy-and-tasty_recipe_report"
        where recipe_id = ${recipe!.id}`,
    ).toHaveLength(0);
    await owner.context().close();
  });

  test("viewers and signed-out visitors can't read reports", async ({
    page,
  }) => {
    const read = async () =>
      (
        await page.request.get("/api/trpc/authorized.report.getReports", {
          params: { input: JSON.stringify({ json: {} }) },
        })
      ).status();

    expect(await read()).toBe(401);
    await page.goto("/login");
    await logIn(page, VIEWER);
    await page.waitForURL((url) => url.pathname === "/");
    expect(await read()).toBe(403);

    await page.goto("/dashboard/reports");
    await expect(page).toHaveURL((url) => url.pathname === "/");
  });
});
