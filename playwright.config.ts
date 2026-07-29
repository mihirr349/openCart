import { defineConfig } from '@playwright/test';
import { BASE_URL } from './config/envConfig';
import { getAuthFilePath, getAuthSetupFilePath, getTestFile } from './utils/FilePathHelper';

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

  // projects: [
  //   {
  //     name: 'noAuth',
  //     use: {
  //       browserName: 'chromium',
  //     },
  //   },
  //   {
  //     name: 'registerSetup',
  //     testDir: './',
  //     testMatch: getAuthSetupFilePath('register'),
  //   },
  //   {
  //     name: 'loginSetup',
  //     testDir: './',
  //     testMatch: getAuthSetupFilePath('login'),
  //     dependencies: ['registerSetup'],
  //   },
  //   {
  //     name: 'loginTests',
  //     testDir: './',
  //     testMatch: getTestFile('loginPageTest'),
  //     dependencies: ['noAuth'],
  //   },
  //   {
  //     name: 'chromium',
  //     use: {
  //       browserName: 'chromium',
  //       storageState: getAuthFilePath('adminUserSession'),
  //     },
  //     dependencies: ['loginSetup'],
  //   },
  // ]
});