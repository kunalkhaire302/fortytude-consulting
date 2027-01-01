import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60000,
  workers: 2,
  fullyParallel: true,
  reporter: "list",
  use: {
    channel: "chrome",
    baseURL: process.env.TEST_URL || "http://localhost:4173",
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
  webServer: process.env.TEST_URL
    ? undefined
    : { command: "npm run preview", url: "http://localhost:4173", reuseExistingServer: true },
});
