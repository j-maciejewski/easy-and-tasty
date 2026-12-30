import { expect, type Page, test } from "@playwright/test";

import { connectDb } from "./db";

const CATEGORY = "beef";

test.describe("recipe sorting", { tag: "@advanced" }, () => {
  let sql: ReturnType<typeof connectDb>;

  test.beforeAll(() => {
    sql = connectDb();
  });
  test.afterAll(() => sql.end());

  const cards = (page: Page) =>
    page
      .locator('main a[href^="/recipe/"]')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href")!.split("/").pop()!),
      );

  const scrollToEnd = async (page: Page, count: number) => {
    await expect(async () => {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      expect((await cards(page)).length).toBeGreaterThanOrEqual(count);
    }).toPass();
  };

  test("newest puts a long-held draft first once it's published", async ({
    request,
  }) => {
    const [held] = await sql<
      { id: number; created_at: Date; publishedAt: Date }[]
    >`
      select id, created_at, "publishedAt" from "easy-and-tasty_recipe"
      where "publishedAt" is not null order by "publishedAt" limit 1`;
    const setDates = (createdAt: Date, publishedAt: Date) => sql`
      update "easy-and-tasty_recipe"
      set created_at = ${createdAt}, "publishedAt" = ${publishedAt}
      where id = ${held!.id}`;

    await setDates(new Date("2020-01-01"), new Date("2100-01-01"));
    try {
      const response = await request.get(
        "/api/trpc/public.recipe.getInfiniteAllRecipes?input=%7B%22json%22%3A%7B%7D%7D",
      );
      const { result } = await response.json();
      expect(result.data.json.recipes[0].id).toBe(held!.id);
    } finally {
      await setDates(held!.created_at, held!.publishedAt);
    }
  });

  test("top rated keeps its order while ratings change", async ({ page }) => {
    const recipes = await sql<{ id: number; slug: string }[]>`
      select r.id, r.slug from "easy-and-tasty_recipe" r
      join "easy-and-tasty_recipe_category" l on l.recipe_id = r.id
      join "easy-and-tasty_category" c on c.id = l.category_id
      where c.slug = ${CATEGORY} and r."publishedAt" is not null
      order by r.id desc`;
    // The lowest id sorts last once its ratings are gone
    const loved = recipes.at(-1)!;
    const [single, disliked] = recipes.slice(-3, -1);
    const clear = () => sql`
      delete from "easy-and-tasty_recipe_rating"
      where recipe_id in ${sql(recipes.map(({ id }) => id))}`;
    const rate = (recipeId: number, scores: number[]) => sql`
      insert into "easy-and-tasty_recipe_rating" (user_id, recipe_id, score)
      select u.id, ${recipeId}, s.score
      from unnest(${scores}::int[]) with ordinality s(score, n)
      join "easy-and-tasty_user" u on u.email = 'test' || s.n || '@mail.com'`;

    await clear();
    await rate(loved.id, [5, 5, 5, 4]);
    await rate(single!.id, [5]);
    await rate(disliked!.id, [1]);

    await page.goto(`/categories/${CATEGORY}`);
    // A click before hydration does nothing
    await expect(async () => {
      await page.getByRole("combobox", { name: "Sort recipes" }).click();
      await page.getByRole("option", { name: "Top rated" }).click();
      await expect(page).toHaveURL(/\?sortBy=rating$/, { timeout: 5_000 });
    }).toPass();

    const rated = [loved.slug, single!.slug, disliked!.slug];
    const expected = [
      ...rated,
      ...recipes.map(({ slug }) => slug).filter((s) => !rated.includes(s)),
    ];
    await expect.poll(() => cards(page)).toEqual(expected.slice(0, 12));
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`/categories/${CATEGORY}$`),
    );

    // Its new place is on the last page, where it must not show up twice
    await sql`
      delete from "easy-and-tasty_recipe_rating" where recipe_id = ${loved.id}`;
    await scrollToEnd(page, expected.length);
    expect(await cards(page)).toEqual(expected);
    await clear();
  });

  test("the next page loads when scroll changes arrive together", async ({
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

    await page.goto("/all-recipes");
    await scrollToEnd(page, 24);
  });

  test("quickest works together with filters", async ({ page }) => {
    const recipes = await sql<{ slug: string }[]>`
      select slug from "easy-and-tasty_recipe"
      where "publishedAt" is not null and 'vegan' = any(diets) and time <= 60
      order by time, id`;
    expect(recipes.length).toBeGreaterThan(12);

    await page.goto("/all-recipes?diet=vegan&maxTime=60&sortBy=time");
    await expect(
      page.getByRole("combobox", { name: "Sort recipes" }),
    ).toHaveText(/Quickest/);
    await scrollToEnd(page, recipes.length);
    expect(await cards(page)).toEqual(recipes.map(({ slug }) => slug));
  });
});
