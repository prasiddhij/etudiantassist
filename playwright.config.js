import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  use: { browserName: "chromium" },
  webServer: {
    command: "python -m http.server 4173 --bind 127.0.0.1",
    port: 4173,
    reuseExistingServer: !process.env.CI
  }
});
