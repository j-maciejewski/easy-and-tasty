import { expect, test } from "@playwright/test";

// Runs against a deployed preview backed by real data: read-only, and no
// assumptions about which recipes or articles exist.

test("home page renders with security headers", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  expect(response?.headers()["content-security-policy"]).toBeTruthy();

  await expect(page).toHaveTitle(/Easy and Tasty/);
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
});

for (const { path, heading, card } of [
  { path: "/all-recipes", heading: "All recipes", card: 'a[href^="/recipe/"]' },
  {
    path: "/articles",
    heading: "Articles",
    card: 'a[href^="/"]:not([href="/"])',
  },
]) {
  test(`${path} lists items and the first one opens`, async ({ page }) => {
    await page.goto(path);
    await expect(
      page.getByRole("heading", { name: heading, level: 1 }),
    ).toBeVisible();

    const first = page.getByRole("main").locator(card).first();
    const href = await first.getAttribute("href");

    await first.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
}

test("login page renders", async ({ page }) => {
  const response = await page.goto("/login");
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("button", { name: "Log in", exact: true }),
  ).toBeVisible();
});

test("unknown paths return the 404 page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page not found", level: 1 }),
  ).toBeVisible();
});
