import { expect, test } from "@playwright/test";

const RECIPE = { slug: "greek-salad", title: "Greek Salad" };

test.describe("offline", { tag: "@advanced" }, () => {
  test("offline page shows an empty state before anything is cached", async ({
    page,
  }) => {
    await page.goto("/offline");

    await expect(
      page.getByRole("heading", { name: "Available offline", level: 1 }),
    ).toBeVisible();
    await expect(
      page.getByText("Nothing saved on this device yet"),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Browse all recipes" }),
    ).toBeVisible();
  });

  test("recipes opened online are listed and readable offline", async ({
    page,
    context,
  }) => {
    await page.goto(`/recipe/${RECIPE.slug}`);
    // The first visit installs the service worker; it only caches navigations
    // once it controls the page.
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (navigator.serviceWorker.controller) return;
      await new Promise((resolve) =>
        navigator.serviceWorker.addEventListener("controllerchange", resolve, {
          once: true,
        }),
      );
    });
    await page.reload();
    await expect(
      page.getByRole("heading", { name: RECIPE.title, level: 1 }),
    ).toBeVisible();

    await context.setOffline(true);

    await page.goto("/offline");
    const saved = page.getByRole("link", { name: RECIPE.title });
    await expect(saved).toBeVisible();

    await saved.click();
    await expect(page).toHaveURL(new RegExp(`/recipe/${RECIPE.slug}$`));
    await expect(
      page.getByRole("heading", { name: RECIPE.title, level: 1 }),
    ).toBeVisible();

    await context.setOffline(false);
  });
});
