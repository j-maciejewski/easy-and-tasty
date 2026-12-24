import { expect, type Page, test } from "@playwright/test";

const RECIPE = { slug: "greek-salad", title: "Greek Salad" };

// The first visit installs the service worker; it only caches navigations once
// it controls the page.
const serviceWorkerReady = (page: Page) =>
  page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (navigator.serviceWorker.controller) return;
    await new Promise((resolve) =>
      navigator.serviceWorker.addEventListener("controllerchange", resolve, {
        once: true,
      }),
    );
  });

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
    await serviceWorkerReady(page);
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

  test("a recipe opened from a link with tracking parameters is saved once", async ({
    page,
    context,
  }) => {
    await page.goto("/faq");
    await serviceWorkerReady(page);
    await page.goto(`/recipe/${RECIPE.slug}?utm_source=newsletter`);
    await page.goto(`/recipe/${RECIPE.slug}`);
    await context.setOffline(true);

    await page.goto("/offline");
    const saved = page.getByRole("link", { name: RECIPE.title });
    await expect(saved).toHaveCount(1);
    await saved.click();
    await expect(
      page.getByRole("heading", { name: RECIPE.title, level: 1 }),
    ).toBeVisible();
    await context.setOffline(false);
  });

  test("a full disk doesn't look like being offline", async ({
    page,
    context,
  }) => {
    await page.goto("/faq");
    await serviceWorkerReady(page);
    const [worker] = context.serviceWorkers();
    await worker!.evaluate(() => {
      const scope = globalThis as unknown as { errors: string[] };
      scope.errors = [];
      addEventListener("unhandledrejection", (event) =>
        scope.errors.push(String((event as PromiseRejectionEvent).reason)),
      );
      addEventListener("error", (event) =>
        scope.errors.push((event as ErrorEvent).message),
      );
      Cache.prototype.put = () =>
        Promise.reject(new DOMException("Full", "QuotaExceededError"));
    });

    await page.goto(`/recipe/${RECIPE.slug}`);
    await expect(
      page.getByRole("heading", { name: RECIPE.title, level: 1 }),
    ).toBeVisible();
    expect(
      await worker!.evaluate(
        () => (globalThis as unknown as { errors: string[] }).errors,
      ),
    ).toEqual([]);
  });
});
