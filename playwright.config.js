import { defineConfig } from '@playwright/test'

// Runs Playwright's own Chromium, headless, against the production build.
// One-time setup on a machine: `npx playwright install chromium`.
// @playwright/test is pinned to 1.60.0 (exact) because newer releases no longer support macOS 13.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:4175', browserName: 'chromium', headless: true, trace: 'retain-on-failure' },
  // Never reuse a running server: it could be an old build and the tests would silently run against it.
  webServer: {
    command: 'npm run build && npm run preview -- --port 4175 --strictPort',
    url: 'http://localhost:4175',
    reuseExistingServer: false,
    timeout: 120_000,
  },
})
