import { defineConfig, devices } from "@playwright/test";

// Not 3000, so a running `next dev` is never reused: the suite needs a production build
const PORT = Number(process.env.E2E_PORT ?? 3100);
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  // Deployed-site smoke tests; run by playwright.preview.config.ts
  testIgnore: "preview/**",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : undefined,
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  // A test that only passes on retry fails the run instead of hiding the flake.
  failOnFlakyTests: !!process.env.CI,
  use: {
    baseURL,
    locale: "en-GB",
    timezoneId: "Europe/Warsaw",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    // CI uses the runner's preinstalled Chrome so no browser or apt deps install.
    channel: process.env.CI ? "chrome" : undefined,
  },
  projects: [
    { name: "setup", testMatch: /.*\.setup\.ts/ },
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
      dependencies: ["setup"],
    },
  ],
  // Runs the production build, so `bun run build` must have run first. The
  // service worker only registers in production, which the offline spec needs.
  webServer: {
    command: `bun run start --port ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
    env: {
      NEXTAUTH_URL: baseURL,
      APP_URL: process.env.APP_URL ?? baseURL,
      // Emails are printed instead of sent, even when .env points at a real SMTP server.
      // Validation would reject the empty value in production mode (CI skips it too).
      SMTP_HOST: "",
      SKIP_ENV_VALIDATION: "1",
    },
  },
});
