import {
  type Browser,
  expect,
  type Locator,
  type Page,
} from "@playwright/test";

// Accounts created by scripts/db/seed.ts: the owner, an editor and
// viewers. Specs that change a user's data use their own account so they
// can run in parallel.
export const OWNER = { email: "test1@mail.com", password: "Test1234." };
export const EDITOR = { email: "test4@mail.com", password: "Test1234." };
export const VIEWER = { email: "test2@mail.com", password: "Test1234." };
/** Posts the comments, so other specs don't see them on their own account. */
export const COMMENTER = { email: "test3@mail.com", password: "Test1234." };

export const OWNER_STORAGE_STATE = "e2e/.auth/owner.json";
export const EDITOR_STORAGE_STATE = "e2e/.auth/editor.json";
export const VIEWER_STORAGE_STATE = "e2e/.auth/viewer.json";

export const logIn = async (
  scope: Page | Locator,
  { email, password }: { email: string; password: string },
) => {
  await scope.getByLabel("Email").fill(email);
  await scope.getByLabel("Password").fill(password);
  await scope.getByRole("button", { name: "Log in", exact: true }).click();
};

/** Logs a viewer in on the login page, which leads to the home page. */
export const logInAsViewer = async (page: Page, account = VIEWER) => {
  await page.goto("/login");
  await logIn(page, account);
  await page.waitForURL((url) => url.pathname === "/");
};

/** A page logged in as the commenter, in a context without the test's own login. */
export const openCommenterPage = async (browser: Browser) => {
  const context = await browser.newContext({ storageState: undefined });
  const page = await context.newPage();
  await logInAsViewer(page, COMMENTER);
  return page;
};

export const unique = (prefix: string) =>
  `${prefix} ${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

/** Answers the open confirmation dialog. */
export const confirm = (page: Page, button: string) =>
  page.getByRole("alertdialog").getByRole("button", { name: button }).click();

/** Creates a recipe through the dashboard form and leaves the page on its edit screen. */
export const createRecipe = async (
  page: Page,
  title: string,
  { publish = true } = {},
) => {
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
  await page.getByRole("combobox", { name: "Budget" }).click();
  await page.getByRole("option", { name: "Cheap" }).click();
  await page.getByRole("spinbutton", { name: "Total time (min)" }).fill("25");
  await page.getByRole("spinbutton", { name: "Servings" }).fill("4");

  await page.getByRole("button", { name: "Add cuisines" }).click();
  await page.getByRole("menuitemcheckbox", { name: "Indian" }).click();
  await page.keyboard.press("Escape");
  // Once its close animation ends, the menu refocuses its trigger, which would
  // dismiss a menu opened in the meantime
  await expect(page.getByRole("menu")).toBeHidden();
  await page.getByRole("button", { name: "Add categories" }).click();
  await page.getByRole("menuitemcheckbox", { name: "Soups" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toBeHidden();

  if (publish) {
    const toggle = page.getByRole("switch", { name: "Publish" });
    await toggle.click();
    await expect(toggle).toBeChecked();
  }

  await page.getByRole("button", { name: "Create recipe" }).click();

  await expect(page.getByText("Recipe was added.")).toBeVisible();
  await expect(page).toHaveURL(/\/dashboard\/recipes\/\d+/);
  await expect(
    page.getByRole("heading", { name: title, level: 1 }),
  ).toBeVisible();
};

/** Dashboard searchboxes ignore typing that lands before hydration, so retry until the URL picks it up. */
export const fillSearch = async (page: Page, name: string, text: string) => {
  const box = page.getByRole("searchbox", { name });
  await expect(async () => {
    await box.fill(text);
    await expect(page).toHaveURL(/[?&]q=/, { timeout: 1000 });
  }).toPass();
};

/** Turns the weekly digest opt-in in the account menu on or off, from any public page. */
export const setDigestOptIn = async (page: Page, subscribed: boolean) => {
  const item = page.getByRole("menuitemcheckbox", {
    name: "Weekly recipe email",
  });
  // A menu opened while the header is still hydrating can close again, so retry from the top.
  await expect(async () => {
    if (!(await item.isVisible())) {
      await page.getByRole("button", { name: "Open user menu" }).click();
    }
    // Disabled until the current setting has loaded
    await expect(item).toBeEnabled({ timeout: 2000 });
    if ((await item.getAttribute("aria-checked")) !== String(subscribed)) {
      await item.click({ timeout: 2000 });
    }
    await expect(item).toHaveAttribute("aria-checked", String(subscribed), {
      timeout: 2000,
    });
  }).toPass();
  await page.keyboard.press("Escape");
};
