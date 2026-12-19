import { createHmac } from "node:crypto";
import { expect, type Page, test } from "@playwright/test";

import {
  createRecipe,
  EDITOR_STORAGE_STATE,
  logIn,
  setDigestOptIn,
  VIEWER,
} from "./fixtures";

// Same format as src/server/newsletter/token.ts
const unsubscribeToken = (userId: string) => {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error("NEXTAUTH_SECRET must match the app's");
  const data = Buffer.from(
    JSON.stringify({ uid: userId, exp: Math.floor(Date.now() / 1000) + 600 }),
  ).toString("base64url");
  const signature = createHmac("sha256", secret)
    .update(`unsubscribe:${data}`)
    .digest("base64url");
  return `${data}.${signature}`;
};

const digestItem = (page: Page) =>
  page.getByRole("menuitemcheckbox", { name: "Weekly recipe email" });

const expectOptIn = async (page: Page, subscribed: boolean) => {
  await page.reload();
  await expect(async () => {
    if (!(await digestItem(page).isVisible())) {
      await page.getByRole("button", { name: "Open user menu" }).click();
    }
    await expect(digestItem(page)).toBeEnabled({ timeout: 2000 });
  }).toPass();
  await expect(digestItem(page)).toHaveAttribute(
    "aria-checked",
    String(subscribed),
  );
  await page.keyboard.press("Escape");
};

// Both tests change the viewer's opt-in, so they must not overlap.
test.describe("digest opt-in", { tag: "@advanced" }, () => {
  test.describe.configure({ mode: "serial" });

  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
    await logIn(page, VIEWER);
    await page.waitForURL((url) => !url.pathname.startsWith("/login"));
    await page.goto("/");
  });

  test("viewer opts in and out from the account menu", async ({ page }) => {
    await setDigestOptIn(page, true);
    await expectOptIn(page, true);

    await setDigestOptIn(page, false);
    await expectOptIn(page, false);
  });

  test("the unsubscribe link works without logging in", async ({
    page,
    browser,
  }) => {
    await setDigestOptIn(page, true);
    const session = await (await page.request.get("/api/auth/session")).json();
    const token = unsubscribeToken(session.user.id);

    const anonymous = await browser.newContext();
    const [data, signature] = token.split(".") as [string, string];
    const tampered = `${Buffer.from(
      JSON.stringify({ uid: "someone-else", exp: 9999999999 }),
    ).toString("base64url")}.${signature}`;

    const rejected = await anonymous.request.get(
      `/api/newsletter/unsubscribe?token=${tampered}`,
    );
    expect(rejected.status()).toBe(400);
    await expectOptIn(page, true);

    const unsubscribe = await anonymous.newPage();
    await unsubscribe.goto(
      `/api/newsletter/unsubscribe?token=${data}.${signature}`,
    );
    await expect(
      unsubscribe.getByText("You won't get the weekly recipe email any more."),
    ).toBeVisible();
    await anonymous.close();

    await expectOptIn(page, false);
  });
});

test.describe("newsletter sending", { tag: "@advanced" }, () => {
  test.use({ storageState: EDITOR_STORAGE_STATE });
  test.describe.configure({ mode: "serial" });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await setDigestOptIn(page, true);
  });

  test("Send digest now sends the digest once", async ({ page }) => {
    await createRecipe(page, `E2E Digest Soup ${Date.now()}`);
    await page.goto("/dashboard/emails/newsletter");
    await expect(page.getByTitle("Next digest preview")).toBeVisible();

    const sendNow = async () => {
      await page.getByRole("button", { name: "Send digest now" }).click();
      const dialog = page.getByRole("alertdialog");
      await dialog.getByRole("button", { name: "Send", exact: true }).click();
      await expect(dialog).toBeHidden();
    };
    const refused = page.getByText(
      "Nothing sent. A digest already went out in the past 6 days.",
    );

    await sendNow();
    // A re-run against the same local database is inside the 6 days already.
    await expect(
      page.getByText(/Digest sent to [1-9]\d* subscribers/).or(refused),
    ).toBeVisible();

    await sendNow();
    await expect(refused.last()).toBeVisible();
    await expect(page.getByText("Last sent")).toBeVisible();
    await expect(page.getByText("Never")).toBeHidden();
  });

  test("Send to all subscribers refuses a repeat within 10 minutes", async ({
    page,
  }) => {
    const subject = `E2E announcement ${Date.now()}`;
    await page.goto("/dashboard/emails/newsletter");

    await page.getByRole("textbox", { name: "Subject" }).fill(subject);
    await page
      .getByRole("textbox", { name: "Message" })
      .fill("First line <b>not bold</b>\n\nSecond paragraph");
    await expect(
      page
        .frameLocator('iframe[title="Email preview"]')
        .getByText("First line <b>not bold</b>"),
    ).toBeVisible();

    const send = async () => {
      await page.getByRole("button", { name: "Send to subscribers" }).click();
      const dialog = page.getByRole("alertdialog", {
        name: new RegExp(`Send "${subject}" to [1-9]\\d* subscribers?\\?`),
      });
      await dialog.getByRole("button", { name: "Send", exact: true }).click();
      return dialog;
    };

    const first = await send();
    await expect(first).toBeHidden();
    await expect(
      page.getByText(/Email sent to [1-9]\d* subscribers/),
    ).toBeVisible();

    await page.getByRole("textbox", { name: "Subject" }).fill(subject);
    await page.getByRole("textbox", { name: "Message" }).fill("Again");
    const second = await send();
    await expect(
      page.getByText(
        "An email with this subject went out in the last 10 minutes.",
      ),
    ).toBeVisible();
    await second.getByRole("button", { name: "Cancel" }).click();
  });
});
