import { expect, test } from "@playwright/test";

test("home page renders the header, sections and footer", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Easy and Tasty/);
  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: /logo/i })).toBeVisible();
  await expect(
    header.getByRole("searchbox", { name: "Search recipes" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Latest Articles", level: 2 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Browse by category", level: 2 }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: "Get the recipe" })
      .first(),
  ).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
});

test("recipe page renders with Recipe JSON-LD", async ({ page }) => {
  await page.goto("/recipe/pad-thai");

  await expect(page).toHaveTitle("Pad Thai - Easy and Tasty");
  await expect(
    page.getByRole("heading", { name: "Pad Thai", level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole("img", { name: "Pad Thai" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Recipe", level: 2 }),
  ).toBeVisible();

  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const recipe = blocks
    .map((block) => JSON.parse(block) as Record<string, unknown>)
    .find((data) => data["@type"] === "Recipe");

  expect(recipe).toMatchObject({
    "@context": "https://schema.org",
    name: "Pad Thai",
    totalTime: expect.stringMatching(/^PT\d+M$/),
  });
  expect(recipe?.recipeIngredient).toEqual(
    expect.arrayContaining([expect.any(String)]),
  );
});

test("header search finds recipes and opens one", async ({ page }) => {
  await page.goto("/");

  const search = page
    .getByRole("banner")
    .getByRole("searchbox", { name: "Search recipes" });
  await search.fill("chicken");

  const result = page
    .getByRole("banner")
    .getByRole("link", { name: "Chicken Tikka Masala" });
  await expect(result).toBeVisible();

  await result.click();
  await expect(page).toHaveURL(/\/recipe\/chicken-tikka-masala$/);
  await expect(
    page.getByRole("heading", { name: "Chicken Tikka Masala", level: 1 }),
  ).toBeVisible();
});

test("header search says when nothing matches", async ({ page }) => {
  await page.goto("/");

  await page
    .getByRole("banner")
    .getByRole("searchbox", { name: "Search recipes" })
    .fill("zzzqqq");

  await expect(
    page.getByRole("banner").getByText("No recipes match that."),
  ).toBeVisible();
});
