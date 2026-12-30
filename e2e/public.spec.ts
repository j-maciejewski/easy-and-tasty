import { expect, type Page, test } from "@playwright/test";

test("home page renders the header, sections and footer", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Easy and Tasty/);
  const header = page.getByRole("banner");
  await expect(
    header.getByRole("link", { name: "Easy and Tasty", exact: true }),
  ).toBeVisible();
  await expect(
    header.getByRole("searchbox", { name: "Search recipes" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Menus and guides", level: 2 }),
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

test("anonymous visitors don't fetch the session", async ({ page }) => {
  const sessionRequests: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/api/auth/session")) {
      sessionRequests.push(request.url());
    }
  });
  await page.goto("/");

  await expect(
    page.getByRole("button", { name: "Log in or sign up" }).first(),
  ).toBeVisible();
  expect(sessionRequests).toEqual([]);
});

test("recipe page renders with Recipe JSON-LD", async ({ page }) => {
  await page.goto("/recipe/pad-thai");

  await expect(page).toHaveTitle("Pad Thai - Easy and Tasty");
  await expect(
    page.getByRole("heading", { name: "Pad Thai", level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole("img", { name: "Pad Thai" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Recipe", level: 2, exact: true }),
  ).toBeVisible();

  await expect(page.getByText("20 min prep, 10 min cooking")).toBeVisible();

  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const recipe = blocks
    .map((block) => JSON.parse(block) as Record<string, unknown>)
    .find((data) => data["@type"] === "Recipe");

  expect(recipe).toMatchObject({
    "@context": "https://schema.org",
    name: "Pad Thai",
    totalTime: "PT30M",
    prepTime: "PT20M",
    cookTime: "PT10M",
  });
  expect(recipe?.recipeIngredient).toEqual(
    expect.arrayContaining([expect.any(String)]),
  );
});

/** Signed-out readers have the switch on the conversions page only */
const chooseUsUnits = async (page: Page) => {
  await page.goto("/kitchen-conversions");
  const us = page.getByRole("button", { name: "US", exact: true });
  await us.click();
  await expect(us).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveAttribute("data-units", "us");
};

test("the chosen units convert the whole recipe and are remembered", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/recipe/baked-ziti");

  const recipe = page.getByRole("article");
  await expect(recipe.getByText("500 g ziti or penne")).toBeVisible();
  await expect(recipe.getByText("1 lb 2 oz ziti or penne")).toBeHidden();
  await expect(recipe.getByText("°F").first()).toBeHidden();

  await chooseUsUnits(page);
  await page.goto("/recipe/baked-ziti");
  await expect(recipe.getByText("1 lb 2 oz ziti or penne")).toBeVisible();
  await expect(recipe.getByText("500 g ziti or penne")).toBeHidden();
  await expect(recipe.getByText("°F").first()).toBeVisible();

  await page.getByRole("button", { name: "Copy ingredients" }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain("- 1 lb 2 oz ziti or penne");

  await page.getByRole("button", { name: "Start cooking" }).click();
  const cookMode = page.getByRole("dialog");
  await expect(cookMode.getByText("1 lb 2 oz ziti or penne")).toBeVisible();
  await page.keyboard.press("Escape");

  // Remembered on another recipe, and applied before hydration
  await page.goto("/recipe/pad-thai", { waitUntil: "commit" });
  await expect(page.locator("html")).toHaveAttribute("data-units", "us");
  await page.emulateMedia({ media: "print" });
  await expect(recipe.getByText(/^\d+ g /).first()).toBeHidden();
  await expect(page.getByText("Budget", { exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

test("unit switch works when storage is blocked", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("blocked", "SecurityError");
      },
    });
  });
  await chooseUsUnits(page);
});

test("steps show the amount of an ingredient, in cook mode too", async ({
  page,
}) => {
  await page.goto("/recipe/baked-ziti");

  const recipe = page.getByRole("article");
  const mince = recipe.getByRole("button", { name: "mince", exact: true });
  const amount = recipe.locator("[popover]:popover-open");

  await page.getByRole("button", { name: "More servings" }).click();
  await mince.focus();
  await page.keyboard.press("Enter");
  await expect(amount).toHaveText(/^(?!250 g).* g Italian sausage/);
  await expect(mince).toHaveAccessibleDescription(/ g Italian sausage/);
  await page.keyboard.press("Escape");
  await expect(amount).toHaveCount(0);
  await expect(mince).toBeFocused();

  await chooseUsUnits(page);
  await page.goto("/recipe/baked-ziti");
  await mince.click();
  await expect(amount).toHaveText(/ (?:oz|lb) .*Italian sausage/);
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Start cooking" }).click();
  const cookMode = page.getByRole("dialog");
  await cookMode.getByRole("button", { name: "Step 3", exact: true }).click();
  await cookMode.getByRole("button", { name: "mince", exact: true }).click();
  const cookAmount = cookMode.locator("[popover]:popover-open");
  await expect(cookAmount).toHaveText(/ (?:oz|lb) .*Italian sausage/);
  // The first Escape closes the amount, the second cook mode
  await page.keyboard.press("Escape");
  await expect(cookAmount).toHaveCount(0);
  await expect(cookMode).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(cookMode).toBeHidden();
});

test("kitchen conversions page converts and lists the tables", async ({
  page,
}) => {
  await page.goto("/recipe/baked-ziti");
  await page
    .getByRole("main")
    .getByRole("link", { name: "Conversions" })
    .click();
  await expect(page).toHaveURL("/kitchen-conversions");

  const converter = page.getByRole("region", { name: "Unit converter" });
  const result = converter.getByRole("status");
  const pick = async (label: string, option: string) => {
    await converter.getByRole("combobox", { name: label }).click();
    await page.getByRole("option", { name: option, exact: true }).click();
  };
  await expect(result).toHaveText("125 g");
  await converter.getByRole("textbox", { name: "Amount" }).fill("1 1/2");
  await pick("Ingredient", "Honey");
  await expect(result).toHaveText("510 g");
  await pick("From", "Gas mark");
  await converter.getByRole("textbox", { name: "Amount" }).fill("4");
  await expect(result).toHaveText("180°C");
  await expect(
    converter.getByRole("combobox", { name: "Ingredient" }),
  ).toBeHidden();
});

test("a recipe's tin opens in the tin converter", async ({ page }) => {
  await page.goto("/recipe/kladdkaka");
  await page
    .getByRole("main")
    .getByRole("link", { name: "Use another tin" })
    .click();
  await expect(page).toHaveURL("/kitchen-conversions?tin=round-20#tins");

  const converter = page.getByRole("region", { name: "Baking tin converter" });
  const result = converter.getByRole("status");
  const recipeTin = converter.getByRole("group", { name: "The recipe’s tin" });
  const ownTin = converter.getByRole("group", { name: "Your tin" });
  await expect(recipeTin.getByLabel("Diameter (cm)")).toHaveValue("20");
  await expect(result).toHaveText("Use the ingredients as they are");
  await ownTin.getByLabel("Diameter (cm)").fill("23");
  await expect(result).toHaveText("Use 1.3 times the ingredients");

  await converter.getByRole("button", { name: "US" }).click();
  await expect(recipeTin.getByLabel("Diameter (in)")).toHaveValue("8");
  await ownTin.getByRole("combobox", { name: "Shape" }).click();
  await page.getByRole("option", { name: "Rectangular" }).click();
  await ownTin.getByLabel("Length (in)").fill("13");
  await expect(result).toHaveText("Use 2.35 times the ingredients");
  await ownTin.getByLabel("Length (in)").fill("");
  await expect(result).toHaveText("Enter sizes from 2 to 24 in");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("kitchen conversions tables are readable", async ({ page }) => {
    await page.goto("/kitchen-conversions");

    await expect(
      page.getByRole("row", { name: "Plain flour 125 g" }),
    ).toBeVisible();
    await expect(
      page.getByRole("row", { name: "180 160 350 4" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Cups to grams" }),
    ).toHaveCount(1);
    await expect(
      page.getByRole("heading", { name: "Changing the tin" }),
    ).toBeVisible();
  });
});

test("recipe page loads sharing on click and comments near the viewport", async ({
  page,
}) => {
  await page.goto("/recipe/pad-thai");

  await expect(page.getByText("Cooked it? Rate it")).toHaveCount(0);
  await page.goto("/recipe/pad-thai#comments");
  await expect(page.getByText("Cooked it? Rate it")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /^Comments/, level: 3 }),
  ).toBeVisible();

  const share = page.getByRole("button", { name: "Share recipe" });
  await share.click();
  const dialog = page.getByRole("dialog", { name: "Share recipe" });
  await expect(
    dialog.getByRole("textbox", { name: "Link to share" }),
  ).toHaveValue(/\/recipe\/pad-thai$/);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(share).toBeFocused();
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

test("search ignores accents", async ({ page }) => {
  for (const query of ["zurek", "żurek"]) {
    await page.goto(`/search?q=${encodeURIComponent(query)}`);
    await expect(
      page.getByRole("main").getByRole("link", { name: "Żurek" }).first(),
    ).toBeVisible();
  }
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

test("header search results can be reached with the keyboard", async ({
  page,
}) => {
  await page.goto("/");

  const header = page.getByRole("banner");
  await header
    .getByRole("searchbox", { name: "Search recipes" })
    .fill("chicken tikka");
  const result = header.getByRole("link", { name: "Chicken Tikka Masala" });
  await expect(result).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(result).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/recipe\/chicken-tikka-masala$/);
  await expect(result).toBeHidden();
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const { opener, dialog, focusStaysOn } of [
    {
      opener: "Open recipe search",
      dialog: "Search recipes",
      focusStaysOn: "searchbox",
    },
    { opener: "Open navigation menu", dialog: "Navigation menu" },
  ] as const) {
    test(`${opener} traps focus and gives it back`, async ({ page }) => {
      await page.goto("/");

      const button = page.getByRole("button", { name: opener });
      await button.click();
      const overlay = page.getByRole("dialog", { name: dialog });
      await expect(overlay).toBeVisible();
      if (focusStaysOn)
        await expect(overlay.getByRole(focusStaysOn)).toBeFocused();

      await page.keyboard.press("Shift+Tab");
      await expect(overlay.locator(":focus")).toHaveCount(1);

      await page.keyboard.press("Escape");
      await expect(overlay).toBeHidden();
      await expect(button).toBeFocused();
    });
  }
});

for (const { path, heading, card } of [
  { path: "/all-recipes", heading: "All recipes", card: 'a[href^="/recipe/"]' },
  {
    path: "/categories",
    heading: "Categories",
    card: 'a[href^="/categories/"]',
  },
  { path: "/cuisines", heading: "Cuisines", card: 'a[href^="/cuisines/"]' },
  {
    path: "/ingredients",
    heading: "Ingredients",
    card: 'a[href^="/ingredients/"]',
  },
  // Article cards link to top-level slugs; skip the breadcrumb's "/".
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

    // A click that lands mid-hydration can be dropped by Link; click again. Each
    // click restarts the navigation, so give it time: items just created by
    // parallel tests aren't prerendered and render on demand.
    await expect(async () => {
      await first.click();
      await expect(page).toHaveURL(new RegExp(`${href}$`), { timeout: 10_000 });
    }).toPass();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
}

for (const { path, heading } of [
  { path: "/categories/pasta", heading: "Pasta" },
  { path: "/cuisines/italian", heading: "Italian" },
  { path: "/ingredients/chickpeas", heading: "Chickpeas" },
]) {
  test(`${path} lists its recipes`, async ({ page }) => {
    await page.goto(path);
    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { name: heading, level: 1 }),
    ).toBeVisible();
    await expect(main.getByText(/^\d+ recipes?$/)).toBeVisible();
    await expect(main.locator('a[href^="/recipe/"]').first()).toBeVisible();
  });
}

test("a recipe page lists the articles that mention it", async ({ page }) => {
  await page.goto("/recipe/bulgogi");
  await expect(
    page.getByRole("heading", { name: "Featured in" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Summer Barbecue" }),
  ).toHaveAttribute("href", "/summer-barbecue");

  // Picked only on landing pages, which aren't articles
  await page.goto("/recipe/moqueca");
  await expect(
    page.getByRole("heading", { name: "Moqueca", level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Featured in" })).toHaveCount(
    0,
  );
});

test("article page renders and unknown paths show the 404 page", async ({
  page,
}) => {
  await page.goto("/comfort-food-classics");
  await expect(page).toHaveTitle("Comfort Food Classics - Easy and Tasty");
  await expect(
    page.getByRole("heading", { name: "Comfort Food Classics", level: 1 }),
  ).toBeVisible();

  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page not found", level: 1 }),
  ).toBeVisible();
});

test("malformed URLs and API inputs are refused instead of failing", async ({
  request,
}) => {
  for (const path of ["", "/recipe", "/categories", "/cuisines", "/menus"]) {
    const response = await request.get(`${path}/no-such-page%00`);
    expect(response.status(), path).toBe(404);
  }

  const inputs: [string, unknown][] = [
    [
      "searchRecipes",
      { query: "soup", cursor: { exact: true, rank: 1e300, id: 1 } },
    ],
    [
      "searchRecipes",
      { query: "soup", cursor: { exact: true, rank: 1, id: 1.5 } },
    ],
    ["getRecipesForSection", { mode: "specific", recipeIds: [99999999999] }],
    [
      "getInfiniteAllRecipes",
      { sortBy: "title", cursor: { value: "\0", id: 1 } },
    ],
    ["getRecipesPublishedSince", "0000-01-01T00:00:00Z"],
  ];
  for (const [procedure, json] of inputs) {
    const response = await request.get(
      `/api/trpc/public.recipe.${procedure}?input=${encodeURIComponent(JSON.stringify({ json }))}`,
    );
    expect(response.status(), procedure).toBe(400);
  }
});

test("ingredient pages list main ingredients, and thin ones aren't indexed", async ({
  page,
}) => {
  const robots = page.locator('meta[name="robots"]');

  await page.goto("/recipe/chana-masala");
  await page
    .getByRole("list", { name: "Categories, cuisines and ingredients" })
    .getByRole("link", { name: "Chickpeas" })
    .click();
  await expect(page).toHaveURL(/\/ingredients\/chickpeas$/);
  await expect(robots).not.toHaveAttribute("content", /noindex/);

  await page.goto("/ingredients/duck");
  await expect(
    page.getByRole("main").getByText("1 recipe", { exact: true }),
  ).toBeVisible();
  await expect(robots).toHaveAttribute("content", "noindex, follow");

  for (const slug of ["salt", "no-such-ingredient"]) {
    const response = await page.goto(`/ingredients/${slug}`);
    expect(response?.status()).toBe(404);
  }
});

for (const { path, heading } of [
  { path: "/faq", heading: "Frequently asked questions" },
  { path: "/contact", heading: "Contact" },
  { path: "/privacy-policy", heading: "Privacy policy" },
]) {
  test(`${path} renders`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: heading, level: 1 }),
    ).toBeVisible();
  });
}

test("recipes can be filtered, shared by URL and cleared", async ({ page }) => {
  await page.goto("/all-recipes");
  const main = page.getByRole("main");
  const count = main.getByText(/^\d+ recipes?$/);
  const vegan = main.getByRole("button", { name: "Vegan", exact: true });
  const total = await count.textContent();

  // A click before hydration does nothing
  await expect(async () => {
    await vegan.click();
    await expect(page).toHaveURL(/\?diet=vegan$/, { timeout: 5_000 });
  }).toPass();
  await main.getByRole("button", { name: "Gluten-free" }).click();
  await expect(page).toHaveURL(/\?diet=vegan&diet=gluten-free$/);

  await page.reload();
  await expect(vegan).toHaveAttribute("aria-pressed", "true");
  await expect(count).not.toHaveText(total!);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/all-recipes$/,
  );

  await main.locator('a[href^="/recipe/"]').first().click();
  const diet = page.getByRole("list", { name: "Diet" });
  await expect(diet.getByText("Vegan")).toBeVisible();
  await expect(diet.getByText("Gluten-free")).toBeVisible();

  await page.goto("/all-recipes?diet=vegan&maxTime=15&difficulty=hard");
  await expect(main.getByText("No recipes match these filters")).toBeVisible();
  await main.getByRole("link", { name: "Clear all filters" }).click();
  await expect(page).toHaveURL(/\/all-recipes$/);
  // Not compared with the first total: parallel tests publish recipes
  await expect(main.locator('a[href^="/recipe/"]').first()).toBeVisible();
});

test("search results can be filtered", async ({ page }) => {
  await page.goto("/search?q=chicken");
  const main = page.getByRole("main");
  const count = main.getByText(/^\d+ recipes?, best matches first$/);
  const total = await count.textContent();

  await expect(async () => {
    await main.getByRole("combobox", { name: "Maximum time" }).click();
    await page.getByRole("option", { name: "Up to 45 min" }).click();
    await expect(page).toHaveURL(/\?q=chicken&maxTime=45$/, { timeout: 5_000 });
  }).toPass();
  await expect(count).not.toHaveText(total!);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/search\?q=chicken$/,
  );

  await main.getByRole("button", { name: "Clear filters" }).click();
  await expect(count).toHaveText(total!);
});

for (const path of ["/all-recipes", "/articles", "/search?q=chicken"]) {
  test(`${path} can load its first page again`, async ({ page, context }) => {
    const responses: string[] = [];
    await page.route(
      /\/api\/trpc\/public\.\w+\.(getInfinite|searchRecipes)/,
      async (route) => {
        const response = await route.fetch();
        responses.push(await response.text());
        await route.fulfill({ response });
      },
    );
    await page.clock.install();
    await page.goto(path);
    await expect(page.locator("main a[href]").first()).toBeVisible();

    // Coming back online refetches lists older than the query stale time;
    // repeated because the page only listens once it has hydrated
    await expect(async () => {
      await page.clock.fastForward("06:00");
      await context.setOffline(true);
      await context.setOffline(false);
      await expect.poll(() => responses.length, { timeout: 2000 }).not.toBe(0);
    }).toPass();

    expect(responses.join()).not.toContain("BAD_REQUEST");
  });
}
