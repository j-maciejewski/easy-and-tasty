import { defineConfig, devices } from "@playwright/test";

const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

export default defineConfig({
  testDir: "./e2e/preview",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : [["list"]],
  use: {
    ...devices["Desktop Chrome"],
    // The deployment to test, e.g. https://easy-and-tasty.vercel.app
    baseURL: process.env.PREVIEW_URL,
    channel: process.env.CI ? "chrome" : undefined,
    trace: "retain-on-failure",
    // Gets past Vercel's deployment protection; the cookie keeps later
    // navigations and assets authorized too.
    extraHTTPHeaders: bypass
      ? {
          "x-vercel-protection-bypass": bypass,
          "x-vercel-set-bypass-cookie": "true",
        }
      : undefined,
  },
});
