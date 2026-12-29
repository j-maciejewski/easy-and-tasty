import { createHash, randomBytes } from "node:crypto";
import { expect, type Page, test } from "@playwright/test";
import { hash } from "bcryptjs";

import { connectDb } from "./db";
import { logIn, unique } from "./fixtures";

const OLD_PASSWORD = "Test1234.";
const NEW_PASSWORD = "Changed5678!";

test.describe("sign-up and password reset", { tag: "@advanced" }, () => {
  let sql: ReturnType<typeof connectDb>;
  let email: string;

  test.beforeAll(() => {
    sql = connectDb();
  });
  test.afterAll(() => sql.end());

  test.beforeEach(() => {
    email = `${unique("e2e-auth").replace(" ", "-")}@example.com`;
  });

  test.afterEach(async () => {
    const pattern = `%${email}%`;
    await sql`delete from "easy-and-tasty_verificationToken" where identifier like ${pattern}`;
    await sql`delete from "easy-and-tasty_rate_limit" where key like ${pattern}`;
    await sql`delete from "easy-and-tasty_email_log" where recipient = ${email}`;
    await sql`delete from "easy-and-tasty_user" where email = ${email}`;
  });

  /** The emailed link's token: only its hash is stored, so the test adds one it knows. */
  const addToken = async (purpose: "verify-email" | "reset-password") => {
    const token = randomBytes(32).toString("hex");
    await sql`
      insert into "easy-and-tasty_verificationToken" (identifier, token, expires)
      values (
        ${`${purpose}:${email}`},
        ${createHash("sha256").update(token).digest("hex")},
        now() + interval '10 minutes'
      )`;
    return token;
  };

  const expectLoggedIn = async (page: Page) => {
    await page.waitForURL((url) => url.pathname === "/");
    await expect(
      page.getByRole("button", { name: "Open user menu" }),
    ).toBeVisible();
  };

  test("a new reader signs up, confirms the email and logs in", async ({
    page,
  }) => {
    await page.goto("/sign-up");
    await page.getByLabel("Name").fill("New Reader");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill(OLD_PASSWORD);
    await page.getByRole("button", { name: "Create an account" }).click();
    await expect(
      page.getByText("Check your inbox to confirm your email"),
    ).toBeVisible();

    await logIn(page, { email, password: OLD_PASSWORD });
    await expect(
      page.getByText("Please confirm your email before signing in."),
    ).toBeVisible();

    await page.goto(`/verify-email?token=${await addToken("verify-email")}`);
    await page.getByRole("button", { name: "Confirm email" }).click();
    await expect(
      page.getByText("Your email has been confirmed."),
    ).toBeVisible();

    await logIn(page, { email, password: OLD_PASSWORD });
    await expectLoggedIn(page);
  });

  test("a password reset signs other devices out and lets them log in again", async ({
    page: otherDevice,
    browser,
  }) => {
    await sql`
      insert into "easy-and-tasty_user" (id, name, email, password, "emailVerified")
      values (
        ${crypto.randomUUID()}, 'Reset Reader', ${email},
        ${await hash(OLD_PASSWORD, 10)}, now()
      )`;
    await otherDevice.goto("/login");
    await logIn(otherDevice, { email, password: OLD_PASSWORD });
    await expectLoggedIn(otherDevice);
    // A session from the same second as the password change stays valid
    await otherDevice.waitForTimeout(1100);

    const context = await browser.newContext();
    const page = await context.newPage();
    const resetLink = `/reset-password?token=${await addToken("reset-password")}`;
    const setPassword = async () => {
      await page.goto(resetLink);
      await page.getByLabel("New password").fill(NEW_PASSWORD);
      await page.getByRole("button", { name: "Update password" }).click();
    };
    await setPassword();
    await expect(
      page.getByText("Your password has been updated."),
    ).toBeVisible();

    await logIn(page, { email, password: OLD_PASSWORD });
    await expect(page.getByText("Invalid email or password.")).toBeVisible();

    await setPassword();
    await expect(
      page.getByText("This reset link is invalid or has expired."),
    ).toBeVisible();
    await context.close();

    await otherDevice.reload();
    await expect(
      otherDevice.getByRole("button", { name: "Open user menu" }),
    ).toBeHidden();
    await expect
      .poll(async () =>
        (await otherDevice.request.get("/api/auth/session")).json(),
      )
      .toEqual({});

    await otherDevice.goto("/login");
    await expect(otherDevice).toHaveURL(/\/login$/);
    await logIn(otherDevice, { email, password: NEW_PASSWORD });
    await expectLoggedIn(otherDevice);
  });
});
