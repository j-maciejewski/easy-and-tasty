import { expect, test } from "@playwright/test";

import { OWNER_STORAGE_STATE } from "./fixtures";

for (const job of [
  "newsletter-digest",
  "anonymize-events",
  "refresh-view-stats",
]) {
  test(`the ${job} cron rejects requests without the secret`, async ({
    request,
  }) => {
    const response = await request.get(`/api/cron/${job}`);
    expect(response.status()).toBe(401);
  });
}

test.describe("newsletter dashboard", () => {
  test.use({ storageState: OWNER_STORAGE_STATE });

  test("shows the subscriber count and the next digest", async ({ page }) => {
    await page.goto("/dashboard/emails/newsletter");

    await expect(
      page.getByRole("heading", { name: "Newsletter", level: 1 }),
    ).toBeVisible();
    await expect(page.getByText("Subscribers", { exact: true })).toBeVisible();
    // Data-agnostic: the preview only exists if a recipe was published this week
    await expect(
      page
        .getByTitle("Next digest preview")
        .or(page.getByText("No recipes were published in the last 7 days")),
    ).toBeVisible();
    await expect(page.getByTitle("Email preview")).toBeVisible();
  });
});
