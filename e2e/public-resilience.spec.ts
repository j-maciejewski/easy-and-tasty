import { expect, test } from "@playwright/test";

import { OWNER_STORAGE_STATE } from "./fixtures";

test.describe("public pages when things go wrong", { tag: "@advanced" }, () => {
  // Requests made by the service worker would bypass page.route
  test.use({ serviceWorkers: "block" });

  test("a photo that fails to load is requested again", async ({ page }) => {
    let requests = 0;
    await page.route("**/_next/image?*", (route) => {
      requests += 1;
      return requests === 1
        ? route.fulfill({ status: 504 })
        : route.fulfill({
            contentType: "image/svg+xml",
            body: '<svg xmlns="http://www.w3.org/2000/svg" width="3" height="2"/>',
          });
    });
    await page.goto("/recipe/spaghetti-carbonara");

    const photo = page
      .getByRole("img", { name: "Spaghetti Carbonara" })
      .first();
    await expect
      .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth), {
        timeout: 15_000,
      })
      .toBeGreaterThan(0);
    await expect(photo).toHaveAttribute("data-retry", "1");
  });

  test("a carousel starts when scroll changes arrive together", async ({
    page,
  }) => {
    // What a busy browser does: "out of view" and "in view" in a single call
    await page.addInitScript(() => {
      const Native = window.IntersectionObserver;
      window.IntersectionObserver = class extends Native {
        constructor(
          callback: IntersectionObserverCallback,
          options?: IntersectionObserverInit,
        ) {
          super((entries, observer) => {
            const outOfView = entries.map(
              ({ target }) =>
                ({
                  target,
                  isIntersecting: false,
                }) as IntersectionObserverEntry,
            );
            callback([...outOfView, ...entries], observer);
          }, options);
        }
      };
    });
    await page.goto("/");
    // Finds and scrolls in one step: React first streams a stand-in for the row
    // and swaps it out, so an element found earlier may have left the page
    await page.evaluate(() =>
      document
        .querySelector("[aria-roledescription=carousel]")!
        .scrollIntoView(),
    );

    await expect(
      page.getByRole("button", { name: "Go to slide 2" }).first(),
    ).toBeVisible();
  });

  test("the conversion tables stay when the converters can't load", async ({
    page,
  }) => {
    await page.route("**/_next/static/chunks/**", async (route) => {
      const response = await route.fetch();
      const code = await response.text();
      return code.includes("No such gas mark")
        ? route.abort()
        : route.fulfill({ response, body: code });
    });
    await page.goto("/kitchen-conversions");

    await expect(page.getByText("This part couldn't load.")).toBeVisible();
    await expect(
      page.getByRole("row", { name: "Plain flour 125 g" }),
    ).toBeVisible();
  });

  test("an unknown article sort shows the newest articles", async ({
    page,
  }) => {
    const rejected: string[] = [];
    page.on("request", (request) => {
      if (/\/api\/.*nonsense/.test(request.url())) rejected.push(request.url());
    });
    await page.goto("/articles?sortBy=nonsense", { waitUntil: "networkidle" });

    expect(rejected).toEqual([]);
    await expect(
      page.getByRole("main").getByRole("heading", { level: 2 }).first(),
    ).toBeVisible();
  });
});

test.describe("comments", { tag: "@advanced" }, () => {
  test.use({ storageState: OWNER_STORAGE_STATE });

  test("one posted while the list loads shows up", async ({ browser }) => {
    // Requests made by the service worker would bypass page.route
    const context = await browser.newContext({
      storageState: OWNER_STORAGE_STATE,
      serviceWorkers: "block",
    });
    const page = await context.newPage();
    const text = `E2E early ${Date.now()}`;
    const input = page.getByRole("textbox", { name: "Add a comment" });

    // The list is read before the comment exists and delivered after it was posted
    const firstLoad = new Promise<() => Promise<void>>((resolve) =>
      page.route(
        /getCommentsByRecipeId/,
        async (route) => {
          const response = await route.fetch();
          resolve(() => route.fulfill({ response }));
        },
        { times: 1 },
      ),
    );
    await page.goto("/recipe/mast-o-khiar#comments");
    const deliverFirstLoad = await firstLoad;
    await input.fill(text);
    await page.getByRole("button", { name: "Post comment" }).click();
    await expect(input).toHaveValue("");
    await deliverFirstLoad();

    const comment = page.locator(".rounded-2xl", { hasText: text });
    await comment.getByRole("button", { name: "Delete comment" }).click();
    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Delete" })
      .click();
    await expect(comment).toHaveCount(0);
    await context.close();
  });

  test("editing works from the keyboard", async ({ page }) => {
    const text = `E2E edit ${Date.now()}`;
    await page.goto("/recipe/mast-o-khiar#comments");
    await page.getByRole("textbox", { name: "Add a comment" }).fill(text);
    await page.getByRole("button", { name: "Post comment" }).click();

    const comment = page.locator(".rounded-2xl", { hasText: text });
    const editButton = comment.getByRole("button", {
      name: "Edit comment",
    });
    const box = page.getByRole("textbox", { name: "Edit comment" });

    await editButton.press("Enter");
    await expect(box).toBeFocused();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(box).toHaveCount(0);
    await expect(editButton).toBeFocused();

    await editButton.press("Enter");
    await box.fill(`${text} changed`);
    await page
      .getByRole("button", { name: "Save", exact: true })
      .press("Enter");
    await expect(page.getByText(`${text} changed`)).toBeVisible();
    await expect(editButton).toBeFocused();

    await comment.getByRole("button", { name: "Delete comment" }).click();
    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Delete" })
      .click();
    await expect(page.getByText(text)).toHaveCount(0);
  });
});
