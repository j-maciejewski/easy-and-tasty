import { expect, type Page, test } from "@playwright/test";

import { connectDb } from "./db";
import { OWNER, OWNER_STORAGE_STATE } from "./fixtures";

const USERS = '"easy-and-tasty_user"';
const EMAIL_LOG = '"easy-and-tasty_email_log"';

test.describe("dashboard users and emails", { tag: "@advanced" }, () => {
  test.use({ storageState: OWNER_STORAGE_STATE });

  let sql: ReturnType<typeof connectDb>;
  let tag: string;

  test.beforeAll(() => {
    sql = connectDb();
  });
  test.afterAll(() => sql.end());

  test.beforeEach(() => {
    tag = `e2e-unverified-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  });

  test.afterEach(async () => {
    const pattern = `%${tag}%`;
    await sql`delete from "easy-and-tasty_verificationToken" where identifier like ${pattern}`;
    await sql`delete from "easy-and-tasty_rate_limit" where key like ${pattern}`;
    await sql`delete from ${sql.unsafe(USERS)} where email like ${pattern}`;
  });

  const seedUser = async (
    label: string,
    {
      role = "viewer",
      daysAgo = 0,
      verified = false,
    }: { role?: "viewer" | "editor"; daysAgo?: number; verified?: boolean },
  ) => {
    const name = `${tag} ${label}`;
    await sql`
      insert into ${sql.unsafe(USERS)} (id, name, email, password, role, created_at, "emailVerified")
      values (
        ${crypto.randomUUID()}, ${name}, ${`${tag}-${label.replaceAll(" ", "-")}@example.com`},
        'not-a-real-hash', ${role},
        now() - make_interval(days => ${daysAgo}),
        ${verified ? sql`now()` : null}
      )`;
    return name;
  };

  const openUnverified = (page: Page) =>
    page.goto(`/dashboard/users?view=unverified&q=${tag}`);

  const userRow = (page: Page, name: string) =>
    page.getByRole("row", { name: new RegExp(name) });

  test("resending verification respects the per-address cooldown", async ({
    page,
  }) => {
    const name = await seedUser("recent viewer", {});
    await openUnverified(page);

    const resend = async () => {
      await userRow(page, name)
        .getByRole("button", { name: "Open menu" })
        .click();
      await page.getByRole("menuitem", { name: "Resend verification" }).click();
      // A click on the trigger while the menu animates out only closes it again
      await expect(page.getByRole("menu")).toBeHidden();
    };

    await resend();
    await expect(
      page.getByText(`Verification email sent to ${name}.`),
    ).toBeVisible();

    await resend();
    await expect(
      page.getByText(
        "A verification email was just sent. Try again in a minute.",
      ),
    ).toBeVisible();
  });

  test("bulk delete removes only old unverified viewers", async ({ page }) => {
    const oldViewer = await seedUser("old viewer", { daysAgo: 3000 });
    const recentViewer = await seedUser("recent viewer", { daysAgo: 1 });
    const oldEditor = await seedUser("old editor", {
      role: "editor",
      daysAgo: 3000,
    });
    const oldVerified = await seedUser("old verified", {
      daysAgo: 3000,
      verified: true,
    });

    await openUnverified(page);
    await expect(userRow(page, oldViewer)).toContainText("3000 days");
    await expect(userRow(page, recentViewer)).toContainText("1 day");
    await expect(userRow(page, oldEditor)).toBeVisible();

    // Far older than anything outside this test, so parallel specs are untouched
    const deleteButton = page.getByRole("button", {
      name: "Delete older than 2000 days",
    });
    // Rows are server-prefetched, so they can show before hydration and a
    // fill that lands first is dropped
    await expect(async () => {
      await page
        .getByRole("spinbutton", { name: "Days since signup" })
        .fill("2000");
      await expect(deleteButton).toBeVisible({ timeout: 1000 });
    }).toPass();
    await deleteButton.click();
    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Delete" })
      .click();
    await expect(
      page.getByText(/unverified users? (was|were) deleted\./),
    ).toBeVisible();

    await expect(userRow(page, oldViewer)).toHaveCount(0);
    await expect(userRow(page, recentViewer)).toBeVisible();
    await expect(userRow(page, oldEditor)).toBeVisible();

    const remaining = await sql<{ name: string }[]>`
      select name from ${sql.unsafe(USERS)} where email like ${`%${tag}%`} order by name`;
    expect(remaining.map((row) => row.name)).toEqual(
      [oldEditor, oldVerified, recentViewer].sort(),
    );
  });

  // Both test sends below share the admin's limit of 5 per 15 minutes
  const resetTestEmailLimit = () => sql`
    delete from "easy-and-tasty_rate_limit"
    where key = 'testEmailByUser:' || (select id from ${sql.unsafe(USERS)} where email = ${OWNER.email})`;

  test("an admin can send a test email to themselves", async ({ page }) => {
    await resetTestEmailLimit();

    await page.goto("/dashboard/emails/templates");
    await page.getByRole("tab", { name: "Password reset" }).click();
    await page
      .getByRole("tabpanel", { name: "Password reset" })
      .getByRole("button", { name: "Send test to me" })
      .click();
    await expect(
      page.getByText(`Test email sent to ${OWNER.email}.`),
    ).toBeVisible();
  });

  test("a test email is logged as skipped without SMTP", async ({ page }) => {
    await resetTestEmailLimit();
    const [{ now } = { now: null }] = await sql`select now()`;

    await page.goto("/dashboard/emails/templates");
    await page.getByRole("tab", { name: "Email verification" }).click();
    await page
      .getByRole("tabpanel", { name: "Email verification" })
      .getByRole("button", { name: "Send test to me" })
      .click();
    await expect(
      page.getByText(`Test email sent to ${OWNER.email}.`),
    ).toBeVisible();

    // By subject, so the password reset test send above can't satisfy this
    await expect
      .poll(async () => {
        const rows = await sql`
          select status from ${sql.unsafe(EMAIL_LOG)}
          where type = 'test' and subject = '[Test] Confirm your email'
            and lower(recipient) = lower(${OWNER.email}) and created_at >= ${now}`;
        return rows.map((row) => row.status);
      })
      .toEqual(["skipped"]);

    await page.goto(
      `/dashboard/emails?type=test&q=${encodeURIComponent(OWNER.email)}`,
    );
    await expect(
      page.getByRole("cell", { name: "t***@mail.com", exact: true }).first(),
    ).toBeVisible();
    await expect(page.getByText(OWNER.email, { exact: true })).toHaveCount(0);
  });
});
