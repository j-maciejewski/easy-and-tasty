import { expect, test } from "@playwright/test";

import {
  createRecipe,
  EDITOR_STORAGE_STATE,
  fillSearch,
  logInAsViewer,
  OWNER_STORAGE_STATE,
} from "./fixtures";

test.describe("as the owner", () => {
  test.use({ storageState: OWNER_STORAGE_STATE });

  test("only the content pane scrolls, not the page", async ({ page }) => {
    await page.goto("/dashboard/recipes");
    // Screen-reader-only text below the fold is what can stretch the page.
    await expect(page.getByText("More pages")).toBeAttached();

    expect(
      await page.evaluate(
        () => document.documentElement.scrollHeight - window.innerHeight,
      ),
    ).toBe(0);
  });

  for (const { from, landsOn } of [
    { from: "/", landsOn: /\/$/ },
    { from: "/dashboard", landsOn: /\/login/ },
  ]) {
    test(`logging out on ${from} ends the session`, async ({ page }) => {
      await page.goto(from);
      await (from === "/"
        ? page.getByRole("button", { name: "Open user menu" })
        : page.getByRole("button", { name: /owner/i })
      ).click();
      // Reading the session renews its cookie, so wait until logging out is done
      const signedOut = page.waitForResponse("**/api/auth/signout");
      await page.getByRole("menuitem", { name: "Log out" }).click();
      await signedOut;
      await expect(page).toHaveURL(landsOn);
      const session = await page.request.get("/api/auth/session");
      expect(await session.json()).toEqual({});
    });
  }

  test("admin creates and publishes a recipe", async ({ page, context }) => {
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
      path: "/dashboard/emails",
      ready: { role: "searchbox", name: "Exact email address" },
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
      path: "/dashboard/broken-content",
      ready: { role: "searchbox", name: "Search broken content" },
    },
    {
      path: "/dashboard/tracking",
      ready: { role: "heading", name: "Reader insights" },
    },
    {
      path: "/dashboard/audit",
      ready: { role: "searchbox", name: "Search actions" },
    },
  ] as const) {
    test(`${path} loads`, async ({ page }) => {
      await page.goto(path);
      await expect(
        page.getByRole("main").getByRole(ready.role, { name: ready.name }),
      ).toBeVisible();
    });
  }

  test("sidebar navigates away from the navigation editor", async ({
    page,
  }) => {
    await page.goto("/dashboard/navigation");
    await expect(
      page.getByRole("main").getByRole("button", { name: "New item" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Recipes", exact: true }).click();
    await page.waitForURL("**/dashboard/recipes");
  });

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

  test("email templates render a preview of each email", async ({ page }) => {
    await page.goto("/dashboard/emails/templates");

    for (const { tab, subject, cta, path } of [
      {
        tab: "Email verification",
        subject: "Confirm your email",
        cta: "Confirm email",
        path: "/verify-email",
      },
      {
        tab: "Account exists",
        subject: "You already have an account",
        cta: "Reset password",
        path: "/reset-password",
      },
      {
        tab: "Password reset",
        subject: "Reset your password",
        cta: "Reset password",
        path: "/reset-password",
      },
    ]) {
      await page.getByRole("tab", { name: tab }).click();
      const panel = page.getByRole("tabpanel", { name: tab });
      await expect(panel.getByText(subject, { exact: true })).toBeVisible();
      await expect(
        panel
          .frameLocator(`iframe[title="${tab} HTML preview"]`)
          .getByRole("link", { name: cta }),
      ).toHaveAttribute("href", new RegExp(`${path}\\?token=preview-token$`));
      await expect(panel.locator("pre")).toContainText(
        `${path}?token=preview-token`,
      );
    }
  });

  test("users tabs filter by email verification", async ({ page }) => {
    const user = page.getByRole("cell", { name: "test2@mail.com" });
    const deleteStale = page.getByRole("button", {
      name: "Delete older than 30 days",
    });
    // Tab clicks that land before hydration are ignored, so retry until the URL changes.
    const openTab = async (name: string, url: RegExp) => {
      const tab = page.getByRole("tab", { name, exact: true });
      await expect(async () => {
        await tab.click();
        await expect(page).toHaveURL(url, { timeout: 1000 });
      }).toPass();
    };

    await page.goto("/dashboard/users?q=test2%40mail.com");
    await expect(user).toBeVisible();
    await expect(deleteStale).toBeHidden();

    await openTab("Unverified", /[?&]view=unverified/);
    // Seeded accounts are all verified
    await expect(
      page.getByRole("heading", { name: "No results" }),
    ).toBeVisible();
    await expect(deleteStale).toBeVisible();

    await openTab("Verified", /[?&]view=verified/);
    await expect(user).toBeVisible();
    await expect(deleteStale).toBeHidden();

    await page.reload();
    await expect(
      page.getByRole("tab", { name: "Verified", exact: true }),
    ).toHaveAttribute("aria-selected", "true");

    await openTab("All", /\/dashboard\/users\?q=[^&]*$/);
    await expect(user).toBeVisible();
  });

  // Reads the rows scripts/db/seed.ts adds to the email log. Filtered to their
  // address first, so emails other tests send can't push them off the page.
  test("email log masks recipients and filters by type and status", async ({
    page,
  }) => {
    await page.goto("/dashboard/emails");
    await fillSearch(page, "Exact email address", "SEED.Reader@mail.com");
    const rows = page
      .getByRole("table")
      .getByRole("rowgroup")
      .nth(1)
      .getByRole("row");
    const cell = (name: string) =>
      page.getByRole("cell", { name, exact: true });

    await expect(rows).toHaveCount(2);
    await expect(cell("s***@mail.com")).toHaveCount(2);
    await expect(page.getByText("550 <s***@mail.com>")).toBeVisible();
    await expect(
      page.getByRole("table").getByText(/seed\.reader@/i),
    ).toHaveCount(0);

    await page.getByRole("combobox", { name: "Filter by status" }).click();
    await page.getByRole("option", { name: "failed" }).click();
    await expect(page).toHaveURL(/[?&]status=failed/);
    await expect(rows).toHaveCount(1);
    await expect(cell("password-reset")).toBeVisible();

    await page
      .getByRole("button", { name: "Clear filter" })
      .filter({ hasText: "Status" })
      .click();
    await expect(page).not.toHaveURL(/[?&]status=/);
    await page.getByRole("combobox", { name: "Filter by type" }).click();
    await page.getByRole("option", { name: "verification" }).click();
    await expect(page).toHaveURL(/[?&]type=verification/);
    await expect(rows).toHaveCount(1);
    await expect(cell("sent")).toBeVisible();
  });
});

test.describe("audit log", () => {
  test.use({ storageState: OWNER_STORAGE_STATE });

  test("filters by entity type and user", async ({ page }) => {
    await page.goto("/dashboard/audit");
    const main = page.getByRole("main");

    const listbox = page.getByRole("listbox");

    // Clicks before hydration do nothing, so retry with short timeouts and
    // close a list left open by an earlier attempt.
    await expect(async () => {
      await page.keyboard.press("Escape");
      await expect(listbox).toBeHidden({ timeout: 1000 });
      await main
        .getByRole("combobox", { name: "Filter by entity type" })
        .click({ timeout: 1000 });
      await page
        .getByRole("option", { name: "Category" })
        .click({ timeout: 1000 });
      await expect(page).toHaveURL(/[?&]entity=category/, { timeout: 1000 });
    }).toPass();
    await expect(
      main.getByRole("button", { name: "Clear filter" }),
    ).toContainText("Entity: Category");

    await main.getByRole("combobox", { name: "Filter by user" }).click();
    await expect(page.getByRole("option", { name: "All users" })).toBeVisible();
    await page.keyboard.press("Escape");
    // While the list animates out it swallows the next outside click.
    await expect(listbox).toBeHidden();

    await main.getByRole("button", { name: "Clear filter" }).click();
    await expect(page).not.toHaveURL(/entity=/);
  });
});

test.describe("as an editor", () => {
  test.use({ storageState: EDITOR_STORAGE_STATE });

  test("the sidebar only links to content pages", async ({ page }) => {
    await page.goto("/dashboard");
    const link = (name: string) =>
      page.getByRole("link", { name, exact: true });

    for (const name of ["Recipes", "Comments", "Media", "Home sections"])
      await expect(link(name)).toBeVisible();
    // Its name ends with the number of broken items when there are any
    await expect(
      page.getByRole("link", { name: /^Broken content( \d+)?$/ }),
    ).toBeVisible();
    for (const name of [
      "Users",
      "SEO",
      "Navigation",
      "Emails",
      "Templates",
      "Newsletter",
      "Audit log",
    ])
      await expect(link(name)).toHaveCount(0);
  });

  for (const path of [
    "users",
    "seo",
    "navigation",
    "emails",
    "emails/templates",
    "emails/newsletter",
    "audit",
  ]) {
    test(`/dashboard/${path} redirects to the summary`, async ({ page }) => {
      await page.goto(`/dashboard/${path}`);
      await expect(page).toHaveURL((url) => url.pathname === "/dashboard");
      await expect(
        page.getByRole("main").getByRole("tab", { name: "Recipes" }),
      ).toBeVisible();
    });
  }

  test("content pages never call an admin-only procedure", async ({ page }) => {
    test.slow();
    // Batched calls can fail inside a 200 response, so read the bodies. They
    // are streamed: response.text() can come back empty once the page moves on.
    const bodies: string[] = [];
    await page.route("**/api/trpc/**", async (route) => {
      const response = await route.fetch();
      bodies.push(await response.text());
      await route.fulfill({ response });
    });

    for (const path of [
      "",
      "/tracking",
      "/recipes",
      "/recipes/1",
      "/recipes/1/stats",
      "/articles",
      "/articles/new",
      "/menus",
      "/menus/new",
      "/media",
      "/broken-content",
      "/categories",
      "/cuisines",
      "/comments",
      "/home-sections",
    ]) {
      await page.goto(`/dashboard${path}`);
      await page.waitForLoadState("networkidle");
      await expect(page).toHaveURL(new RegExp(`/dashboard${path}$`));
      await expect(page.getByRole("main")).not.toBeEmpty();
    }
    expect(bodies.join("")).toContain('"result"');
    expect(bodies.filter((body) => body.includes("FORBIDDEN"))).toEqual([]);
  });
});

test("anonymous visitors are sent to log in", async ({ page }) => {
  await page.goto("/dashboard/recipes");
  await expect(page).toHaveURL(/\/login\?from=%2Fdashboard%2Frecipes$/);
});

test("viewers can't open the dashboard", async ({ page }) => {
  await logInAsViewer(page);

  await page.goto("/dashboard/recipes");
  await expect(page).toHaveURL((url) => url.pathname === "/");
  await expect(
    page.getByRole("main").getByRole("searchbox", { name: "Search recipes" }),
  ).toHaveCount(0);
});
