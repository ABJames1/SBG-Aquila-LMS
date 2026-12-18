import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: "http://localhost:3110",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "pnpm start -p 3110",
    url: "http://localhost:3110/dashboard",
    reuseExistingServer: true,
  },
});
