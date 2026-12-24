import { expect, type Page, test } from "@playwright/test";

const padThai = (page: Page) =>
  page.getByRole("main").getByRole("link", { name: /Pad Thai/ });

const countOf = async (page: Page) => {
  const text = page.getByRole("main").getByText(/^\d+ recipes?\b/);
  return Number.parseInt((await text.textContent())!);
};

test("hides recipes with an avoided ingredient until it is cleared", async ({
  page,
}) => {
  const urls: string[] = [];
  page.on("request", (request) => urls.push(request.url()));

  await page.goto("/cuisines/thai");
  await expect(padThai(page).first()).toBeVisible();
  const total = await countOf(page);

  const openPicker = async (name: string) => {
    // A click before hydration does nothing
    await expect(async () => {
      await page.getByRole("main").getByRole("button", { name }).click();
      await expect(page.getByRole("dialog")).toBeVisible({ timeout: 2_000 });
    }).toPass();
  };

  await openPicker("Hide what I can't eat");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("can miss some");
  await dialog.getByRole("searchbox").fill("fish");
  await dialog.getByRole("checkbox", { name: /^fish Also hides/ }).click();
  await dialog.getByRole("button", { name: "Done" }).click();

  // Pad Thai only has fish through its fish sauce
  await expect(page.getByText("Hiding recipes with fish.")).toBeVisible();
  await expect(padThai(page)).toHaveCount(0);
  await expect.poll(() => countOf(page)).toBeLessThan(total);

  await page.goto("/search?q=pad+thai");
  await expect(page.getByText("Hiding recipes with fish.")).toBeVisible();
  await expect(
    page.getByText(/^\d+ recipes?, best|No recipes left to show/),
  ).toBeVisible();
  await expect(padThai(page)).toHaveCount(0);

  await page
    .getByRole("banner")
    .getByRole("searchbox", { name: "Search recipes" })
    .fill("pad thai");
  const suggestions = page.getByRole("banner").getByRole("search");
  await expect(
    suggestions.getByText("Hiding recipes with fish."),
  ).toBeVisible();
  await expect(suggestions.locator('a[href="/recipe/pad-thai"]')).toHaveCount(
    0,
  );

  await page.goto("/ingredients/fish");
  await expect(page.getByText("No recipes left to show")).toBeVisible();

  await page.goto("/recipe/pad-thai");
  await expect(page.getByText("Contains fish, which you avoid.")).toBeVisible();

  await openPicker("Change what you avoid");
  await dialog.getByRole("button", { name: "Stop hiding fish" }).click();
  await dialog.getByRole("button", { name: "Done" }).click();
  await expect(page.getByText("which you avoid")).toHaveCount(0);

  await page.goto("/cuisines/thai");
  await expect(padThai(page).first()).toBeVisible();
  expect(await countOf(page)).toBe(total);

  // The picks are sent in request bodies, which aren't logged
  expect(urls.filter((url) => url.includes("avoid%22"))).toEqual([]);
});
