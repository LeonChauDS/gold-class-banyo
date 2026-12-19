import { defineConfig, devices } from '@playwright/test';

// By default tests run against the local production build in ./dist,
// served the same way Cloudflare serves it (scripts/serve-dist.mjs).
// To test a deployed preview: BASE_URL=https://your-preview-url npx playwright test
const baseURL = process.env.BASE_URL ?? 'http://localhost:4321';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // Optional: point at an installed Chrome instead of Playwright's own browser.
    launchOptions: process.env.PW_CHROME_PATH ? { executablePath: process.env.PW_CHROME_PATH } : {},
  },
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'node scripts/serve-dist.mjs', url: baseURL, reuseExistingServer: !process.env.CI },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
