import { defineConfig, devices } from '@playwright/test';
import { config as dotenvConfig } from 'dotenv';
import * as path from 'path';

dotenvConfig();

const ENV = process.env.ENV || 'QA';
const HEADLESS = process.env.HEADLESS !== 'false';
const DEFAULT_TIMEOUT = parseInt(process.env.DEFAULT_TIMEOUT || '60000', 10);
const RETRIES = parseInt(process.env.RETRIES || '1', 10);
const WORKERS = parseInt(process.env.WORKERS || '4', 10);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: RETRIES,
  workers: WORKERS,
  reporter: [
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['./reports/extent-reporter.ts', { outputDir: 'reports/extent-report' }],
    ['list'],
    ['json', { outputFile: 'reports/test-results.json' }],
  ],
  timeout: DEFAULT_TIMEOUT,
  expect: {
    timeout: DEFAULT_TIMEOUT,
    toHaveScreenshot: { maxDiffPixels: 100 },
  },

  use: {
    baseURL: '',
    actionTimeout: DEFAULT_TIMEOUT,
    navigationTimeout: DEFAULT_TIMEOUT,
    headless: HEADLESS,
    screenshot: process.env.SCREENSHOT === 'off' ? 'off' : 'on',
    video: process.env.VIDEO === 'on' ? 'retain-on-failure' : 'off',
    trace: process.env.TRACE === 'on' ? 'retain-on-failure' : 'off',
    viewport: { width: 1920, height: 1080 },
    ignoreHTTPSErrors: true,
  },

  projects: [
    {
      name: 'chromium',
      testIgnore: ['**/smoke/**', '**/regression/**'],
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: [
            '--disable-dev-shm-usage',
            '--no-sandbox',
            '--disable-web-security',
          ],
        },
      },
    },
    {
      name: 'firefox',
      testIgnore: ['**/smoke/**', '**/regression/**'],
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      testIgnore: ['**/smoke/**', '**/regression/**'],
      use: {
        ...devices['Desktop Safari'],
      },
    },
    {
      name: 'edge',
      testIgnore: ['**/smoke/**', '**/regression/**'],
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
        launchOptions: {
          args: [
            '--disable-dev-shm-usage',
            '--no-sandbox',
            '--disable-web-security',
          ],
        },
      },
    },
    {
      name: 'smoke',
      testMatch: '**/smoke/**',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: [
            '--disable-dev-shm-usage',
            '--no-sandbox',
            '--disable-web-security',
          ],
        },
      },
    },
    {
      name: 'regression',
      testMatch: '**/regression/**',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: [
            '--disable-dev-shm-usage',
            '--no-sandbox',
            '--disable-web-security',
          ],
        },
      },
    },
  ],

  outputDir: 'test-results',

  globalSetup: require.resolve('./config/globalSetup'),
  globalTeardown: require.resolve('./config/globalTeardown'),
});
