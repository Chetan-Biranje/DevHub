import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: 'http://127.0.0.1:3101',
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH },
  },
  webServer: {
    command: 'npm run start -- --port 3101 --hostname 127.0.0.1',
    url: 'http://127.0.0.1:3101',
    env: { GITHUB_CLIENT_ID: '' },
    reuseExistingServer: false,
  },
});
