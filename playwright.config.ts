import { defineConfig } from '@playwright/test';
import { BASE_URL } from './config/envConfig';

export default defineConfig({
  testDir: './tests',

  /* Run tests in files in parallel */
  fullyParallel: false,

  /* Maximum time one test can run for. */
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },

  reporter: 'html',

  globalTeardown: require.resolve('./setUpHelper/globalSetup/globalTeardown.ts'),

  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: BASE_URL,

    browserName: 'chromium',
    headless: true,
    trace: 'on-first-retry',
  },
});