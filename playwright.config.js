const { defineConfig, devices } = require("@playwright/test");

// Cross-browser E2E. The `webServer` block auto-starts the static app before
// the suite and shuts it down after, so `npm test` is fully self-contained.
module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://localhost:4173",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: "node server.js",
    url: "http://localhost:4173",
    reuseExistingServer: !process.env.CI,
  },
});
