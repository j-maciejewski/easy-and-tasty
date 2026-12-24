import { expect, type Page, test } from "@playwright/test";

import { connectDb } from "./db";
import { OWNER_STORAGE_STATE } from "./fixtures";

// Seeded recipes that no seeded article mentions
const LINKED = "solyanka";
const PICKED = "okonomiyaki";

test.describe("featured in", { tag: "@advanced" }, () => {
  // The service worker answers a repeat visit with the page it saved last time
  test.use({ storageState: OWNER_STORAGE_STATE, serviceWorkers: "block" });

  const slug = `e2e-featured-${crypto.randomUUID().slice(0, 8)}`;
  let sql: ReturnType<typeof connectDb>;

  test.beforeAll(() => {
    sql = connectDb();
  });
  test.afterAll(async () => {
    await sql`delete from "easy-and-tasty_article" where slug like ${`${slug}%`}`;
    await sql.end();
  });

  const mutate = async (page: Page, procedure: string, json: unknown) => {
    const response = await page.request.post(
      `/api/trpc/authorized.article.${procedure}`,
      { data: { json } },
    );
    expect(response.ok(), await response.text()).toBe(true);
    return (await response.json()).result.data.json;
  };

  const expectFeatured = async (
    page: Page,
    recipe: string,
    article: { title: string; slug: string },
    featured = true,
  ) => {
    await page.goto(`/recipe/${recipe}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const link = page.getByRole("link", { name: article.title });
    if (featured) {
      await expect(link).toHaveAttribute("href", `/${article.slug}`);
    } else {
      await expect(link).toHaveCount(0);
    }
  };

  test("recipe pages follow every change to the articles that mention them", async ({
    page,
  }) => {
    const [picked] = await sql<{ id: number }[]>`
      select id from "easy-and-tasty_recipe" where slug = ${PICKED}`;

    const first = { title: `E2E Linking ${slug}`, slug };
    const renamed = { title: `E2E Picking ${slug}`, slug: `${slug}-renamed` };
    const shared = {
      image:
        "https://mf7wcpsx4r.ufs.sh/f/jf0z5ACMkIGAyfF2yUMnd2NI8fRBwpsYu1HgMzh5KoTZ4Lan",
      description: "An article that mentions a recipe.",
      published: true,
    };

    await expectFeatured(page, LINKED, first, false);
    const { id } = await mutate(page, "addArticle", {
      ...shared,
      ...first,
      sections: [
        { id: "a", type: "markdown", content: `[Soup](/recipe/${LINKED})` },
      ],
    });
    await expectFeatured(page, LINKED, first);
    await expectFeatured(page, PICKED, first, false);

    await mutate(page, "editArticle", {
      ...shared,
      ...renamed,
      id,
      updatedAt: null,
      sections: [
        {
          id: "a",
          type: "recipe_carousel",
          recipeFeed: { mode: "specific", recipeIds: [picked!.id], limit: 6 },
        },
      ],
    });
    await expectFeatured(page, LINKED, first, false);
    await expectFeatured(page, PICKED, renamed);

    await mutate(page, "unpublishArticle", id);
    await expectFeatured(page, PICKED, renamed, false);
    await mutate(page, "publishArticle", id);
    await expectFeatured(page, PICKED, renamed);

    await mutate(page, "deleteArticle", id);
    await expectFeatured(page, PICKED, renamed, false);
  });
});
