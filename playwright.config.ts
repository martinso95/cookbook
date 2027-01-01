import { defineConfig, devices } from "@playwright/test";

// Its own port, so tests never use a dev server you already have running.
const port = 3100;

// Tests run against the production build: run `pnpm build` first.
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"]],
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  webServer: {
    command: `pnpm start --port ${port}`,
    port,
  },
  projects: [
    { name: "phone", use: devices["iPhone 15"] },
    { name: "desktop", use: devices["Desktop Chrome"] },
  ],
});
