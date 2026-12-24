import { expect, type Page, test } from "@playwright/test";

import { connectDb } from "./db";
import { logIn } from "./fixtures";

const TARGETS = {
  recipe: {
    path: "/recipe/tabbouleh#comments",
    slug: "tabbouleh",
    target: "easy-and-tasty_recipe",
    comments: "easy-and-tasty_comment",
    targetId: "recipe_id",
    likes: "easy-and-tasty_comment_like",
    commentId: "comment_id",
  },
  article: {
    path: "/tapas-night#comments",
    slug: "tapas-night",
    target: "easy-and-tasty_article",
    comments: "easy-and-tasty_article_comment",
    targetId: "article_id",
    likes: "easy-and-tasty_article_comment_like",
    commentId: "article_comment_id",
  },
};

test.describe("comment sorting", { tag: "@advanced" }, () => {
  let sql: ReturnType<typeof connectDb>;

  test.beforeAll(() => {
    sql = connectDb();
  });
  test.afterAll(() => sql.end());

  const texts = (page: Page) =>
    page.locator(".rounded-2xl p.wrap-break-word").allTextContents();

  for (const [kind, table] of Object.entries(TARGETS)) {
    test(`sorting ${kind} comments by likes`, async ({ page }) => {
      const comments = sql(table.comments);
      const targetId = sql(table.targetId);
      const [target] = await sql<{ id: number }[]>`
        select id from ${sql(table.target)} where slug = ${table.slug}`;
      const id = target!.id;
      const clear = () =>
        sql`delete from ${comments} where ${targetId} = ${id}`;

      const seed = async (text: string, minutesAgo: number, likes: number) => {
        const [comment] = await sql<{ id: number }[]>`
          insert into ${comments} (text, user_id, ${targetId}, created_at)
          select ${text}, id, ${id}, now() - ${minutesAgo} * interval '1 minute'
          from "easy-and-tasty_user" where email = 'test1@mail.com'
          returning id`;
        await sql`
          insert into ${sql(table.likes)} (user_id, ${sql(table.commentId)})
          select id, ${comment!.id} from "easy-and-tasty_user"
          where email in ('test1@mail.com', 'test2@mail.com', 'test4@mail.com')
          order by email limit ${likes}`;
      };

      await clear();
      await seed("Only one", 1, 0);
      await page.goto("/login");
      await logIn(page, { email: "test3@mail.com", password: "Test1234." });
      await page.waitForURL((url) => url.pathname === "/");

      const sort = page.getByRole("group", { name: "Sort comments" });
      await page.goto(table.path);
      await expect(page.getByText("Only one")).toBeVisible();
      await expect(sort).toHaveCount(0);

      // Older than the 200 newest, so only the server can rank them first
      await clear();
      await seed("Three likes", 1000, 3);
      await seed("One like, older", 900, 1);
      await seed("One like, newer", 800, 1);
      await sql`
        insert into ${comments} (text, user_id, ${targetId}, created_at)
        select 'Filler ' || n, u.id, ${id}, now() - n * interval '1 minute'
        from "easy-and-tasty_user" u, generate_series(1, 200) n
        where u.email = 'test1@mail.com'`;

      await page.reload();
      const newest = sort.getByRole("button", { name: "Newest" });
      const mostLiked = sort.getByRole("button", { name: "Most liked" });
      await expect(newest).toHaveAttribute("aria-pressed", "true");
      await expect
        .poll(async () => (await texts(page)).slice(0, 2))
        .toEqual(["Filler 1", "Filler 2"]);

      await mostLiked.click();
      const ranked = ["Three likes", "One like, newer", "One like, older"];
      const top = async (count = 4) => (await texts(page)).slice(0, count);
      await expect.poll(() => top()).toEqual([...ranked, "Filler 1"]);

      // These likes would move "One like, older" up to second place
      const card = (text: string) =>
        page
          .locator(".rounded-2xl")
          .filter({ has: page.getByText(text, { exact: true }) });
      await card("Filler 1").getByRole("button", { name: "Like" }).click();
      await card("One like, older")
        .getByRole("button", { name: "Like comment" })
        .click();
      await expect(
        card("One like, older").getByRole("button", { name: "Unlike comment" }),
      ).toHaveText("2");
      expect(await top()).toEqual([...ranked, "Filler 1"]);

      // Adding, replying, editing and deleting keep the order too
      await page
        .getByRole("textbox", { name: "Add a comment" })
        .fill("Brand new");
      await page.getByRole("button", { name: "Post comment" }).click();
      await expect(card("Brand new")).toBeVisible();
      await card("Three likes")
        .getByRole("button", { name: /^Reply/ })
        .click();
      await page.getByRole("textbox", { name: /^Reply to/ }).fill("A reply");
      await page.getByRole("button", { name: "Post reply" }).click();
      await expect(card("Three likes").getByRole("listitem")).toContainText(
        "A reply",
      );
      await card("Brand new")
        .getByRole("button", { name: "Edit comment" })
        .click();
      await page.locator(".rounded-2xl textarea").fill("Edited");
      await page.getByRole("button", { name: "Save" }).click();
      await expect(card("Edited")).toBeVisible();
      expect((await top(4))[0]).toBe("Three likes");
      expect((await top(5)).slice(2, 4)).toEqual(ranked.slice(1));
      await card("Edited")
        .getByRole("button", { name: "Delete comment" })
        .click();
      await page
        .getByRole("alertdialog")
        .getByRole("button", { name: "Delete" })
        .click();
      await expect(card("Edited")).toHaveCount(0);

      // Choosing the order again ranks by the new likes
      await newest.click();
      await expect.poll(() => top(1)).toEqual(["Filler 1"]);
      await mostLiked.click();
      await expect
        .poll(() => top(5))
        .toEqual([
          "Three likes",
          "A reply",
          "One like, older",
          "Filler 1",
          "One like, newer",
        ]);
      await clear();
    });
  }
});
