import { expect, test } from "@playwright/test";

import { OWNER_STORAGE_STATE } from "./fixtures";

test.describe("public pages when things go wrong", { tag: "@advanced" }, () => {
  // Requests made by the service worker would bypass page.route
  test.use({ serviceWorkers: "block" });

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
    await page
      .getByRole("region")
      .and(page.locator("[aria-roledescription=carousel]"))
      .first()
      .scrollIntoViewIfNeeded();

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

test.describe("editing a comment", { tag: "@advanced" }, () => {
  test.use({ storageState: OWNER_STORAGE_STATE });

  test("works from the keyboard", async ({ page }) => {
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
