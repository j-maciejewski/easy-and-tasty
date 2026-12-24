import { type Browser, expect, type Page, test } from "@playwright/test";

import { connectDb } from "./db";
import { fillSearch, logIn, OWNER_STORAGE_STATE } from "./fixtures";

const COMMENTS = '"easy-and-tasty_comment"';

test.describe("comment replies", { tag: "@advanced" }, () => {
  test.use({ storageState: OWNER_STORAGE_STATE });

  let sql: ReturnType<typeof connectDb>;

  test.beforeAll(() => {
    sql = connectDb();
  });
  test.afterAll(() => sql.end());

  const unique = (prefix: string) =>
    `${prefix} ${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const viewerPage = async (browser: Browser) => {
    const context = await browser.newContext({ storageState: undefined });
    const page = await context.newPage();
    await page.goto("/login");
    await logIn(page, { email: "test3@mail.com", password: "Test1234." });
    await page.waitForURL((url) => url.pathname === "/");
    return page;
  };

  const thread = (page: Page, text: string) =>
    page.locator(".rounded-2xl", { hasText: text });

  for (const [kind, path] of [
    ["recipe", "/recipe/mast-o-khiar#comments"],
    ["article", "/comfort-food-classics#comments"],
  ] as const) {
    test(`replying to a ${kind} comment and deleting the parent`, async ({
      page,
      browser,
    }) => {
      const comment = unique("E2E parent");
      const reply = unique("E2E reply");

      const viewer = await viewerPage(browser);
      await viewer.goto(path);
      await viewer
        .getByRole("textbox", { name: "Add a comment" })
        .fill(comment);
      await viewer.getByRole("button", { name: "Post comment" }).click();
      await expect(thread(viewer, comment)).toBeVisible();

      // Keyboard only: the box takes focus, and closing it gives focus back
      await page.goto(path);
      const replyButton = thread(page, comment).getByRole("button", {
        name: "Reply to Marcella Huels",
      });
      const box = page.getByRole("textbox", {
        name: "Reply to Marcella Huels",
      });
      await replyButton.press("Enter");
      await expect(box).toBeFocused();
      await page.keyboard.type(reply);
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      const posted = thread(page, comment)
        .getByRole("list", { name: "Replies to Marcella Huels" })
        .getByRole("listitem");
      await expect(posted).toContainText(reply);
      await expect(posted.getByText("Team", { exact: true })).toBeVisible();
      await expect(box).toHaveCount(0);
      await expect(replyButton).toBeFocused();

      await viewer.reload();
      const seen = thread(viewer, comment);
      await seen.getByRole("button", { name: "Like reply" }).click();
      await expect(
        seen.getByRole("button", { name: "Unlike reply" }),
      ).toBeVisible();

      await seen.getByRole("button", { name: "Delete comment" }).click();
      const dialog = viewer.getByRole("alertdialog");
      await expect(dialog).toContainText("This also deletes 1 reply");
      await dialog.getByRole("button", { name: "Delete" }).click();
      await expect(viewer.getByText("Comment deleted")).toBeVisible();
      await expect(viewer.getByText(comment)).toHaveCount(0);
      await expect(viewer.getByText(reply)).toHaveCount(0);
      await viewer.context().close();
    });
  }

  /** A comment by a throwaway user on a seeded recipe, with replies by the owner. */
  const seedThread = async (replies: string[]) => {
    const name = unique("E2E Author");
    const userId = crypto.randomUUID();
    await sql`
      insert into "easy-and-tasty_user" (id, name, email, "emailVerified")
      values (${userId}, ${name}, ${`${userId}@example.com`}, now())`;
    const [parent] = await sql<{ id: number; recipe_id: number }[]>`
      insert into ${sql.unsafe(COMMENTS)} (text, user_id, recipe_id)
      select ${`Parent by ${name}`}, ${userId}, id
      from "easy-and-tasty_recipe" where slug = 'kuku-sabzi'
      returning id, recipe_id`;
    if (!parent) throw new Error("Seeded recipe not found");
    const ids: number[] = [];
    for (const text of replies) {
      const [row] = await sql<{ id: number }[]>`
        insert into ${sql.unsafe(COMMENTS)} (text, user_id, recipe_id, parent_id)
        select ${text}, id, ${parent.recipe_id}, ${parent.id}
        from "easy-and-tasty_user" where role = 'owner'
        returning id`;
      ids.push(row!.id);
    }
    // A like by someone else, which must not block deleting the replies
    await sql`
      insert into "easy-and-tasty_comment_like" (user_id, comment_id)
      select u.id, c.id from "easy-and-tasty_user" u, ${sql.unsafe(COMMENTS)} c
      where u.email = 'test2@mail.com' and c.parent_id = ${parent.id}`;
    return { name, userId, parent, replyIds: ids };
  };

  const remaining = async (ids: number[]) =>
    (await sql`select id from ${sql.unsafe(COMMENTS)} where id = any(${ids})`)
      .length;

  /** Resolves once the deletion has settled: the dialog stays open until then. */
  const confirmDelete = async (page: Page) => {
    const dialog = page.getByRole("alertdialog");
    await dialog.getByRole("button", { name: "Delete" }).click();
    // Not an expect: the dialog and its toast also wait for the refetched table,
    // which can take over 5 s while the suite is starting
    await dialog.waitFor({ state: "hidden" });
  };

  test("a reply's parent must be a top-level comment on the same recipe", async ({
    page,
  }) => {
    const { parent, replyIds, userId } = await seedThread([unique("Reply")]);
    const addReply = async (recipeId: number, parentId: number) => {
      const response = await page.request.post(
        "/api/trpc/authenticated.comment.addComment",
        { data: { json: { text: "Misplaced", recipeId, parentId } } },
      );
      return response.status();
    };

    expect(await addReply(parent.recipe_id, replyIds[0]!)).toBe(404);
    expect(await addReply(parent.recipe_id, 2_000_000_000)).toBe(404);
    const [other] = await sql<{ id: number }[]>`
      select id from "easy-and-tasty_recipe"
      where "publishedAt" is not null and id <> ${parent.recipe_id} limit 1`;
    expect(await addReply(other!.id, parent.id)).toBe(404);

    await sql`delete from ${sql.unsafe(COMMENTS)} where id = ${parent.id}`;
    await sql`delete from "easy-and-tasty_user" where id = ${userId}`;
  });

  test("long threads collapse", async ({ page }) => {
    const texts = [1, 2, 3, 4].map((n) => unique(`Reply ${n}`));
    const { name, parent, userId } = await seedThread(texts);

    await page.goto("/recipe/kuku-sabzi#comments");
    const card = thread(page, `Parent by ${name}`);
    await expect(card).toBeVisible();
    await expect(card.getByRole("listitem")).toHaveCount(0);
    await card.getByRole("button", { name: "Show 4 replies" }).click();
    await expect(card.getByRole("listitem")).toContainText(texts);

    await sql`delete from ${sql.unsafe(COMMENTS)} where id = ${parent.id}`;
    await sql`delete from "easy-and-tasty_user" where id = ${userId}`;
  });

  test("staff can moderate replies, and delete a user whose comments have them", async ({
    page,
  }) => {
    const texts = [unique("Reply one"), unique("Reply two")];
    const { name, parent, replyIds } = await seedThread(texts);

    await page.goto("/dashboard/comments");
    await fillSearch(page, "Search comments", texts[0]!);
    const row = page.getByRole("row", { name: new RegExp(texts[0]!) });
    await expect(row).toContainText(`Reply to ${name}: “Parent by ${name}”`);
    await row.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("menuitem", { name: "Delete reply" }).click();
    await confirmDelete(page);
    expect(await remaining([parent.id, ...replyIds])).toBe(2);

    await page.goto("/dashboard/users");
    await fillSearch(page, "Search users", name);
    await page
      .getByRole("row", { name: new RegExp(name) })
      .getByRole("button", { name: "Open menu" })
      .click();
    await page.getByRole("menuitem", { name: "Delete user" }).click();
    await confirmDelete(page);
    expect(await remaining([parent.id, ...replyIds])).toBe(0);
  });
});
