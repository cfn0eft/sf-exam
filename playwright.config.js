'use strict';
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: 'tests/e2e',
  workers: 1,
  maxFailures: 1,
  timeout: 45000,
  expect: { timeout: 12000 },
  use: {
    baseURL: 'http://127.0.0.1:4339',
    headless: true,
    channel: process.env.SFQ_E2E_CHROME === '1' ? 'chrome' : undefined,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 960 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 } } },
  ],
});
