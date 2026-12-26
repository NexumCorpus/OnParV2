import { defineConfig, devices } from 'playwright/test'

// Exercise the single file even in a checkout with no web server or account.
export default defineConfig({
  testDir: './tests/e2e',
  testMatch: 'offline-demo.spec.ts',
  forbidOnly: true,
  reporter: 'list',
  use: {
    offline: true, serviceWorkers: 'block', acceptDownloads: false,
    channel: process.env.ONPAR_BROWSER === 'chrome' ? 'chrome' : undefined,
    launchOptions: { args: ['--disable-gpu', '--disable-background-networking'] },
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 5'] } },
    { name: 'narrow', use: {
      viewport: { width: 320, height: 640 },
      colorScheme: 'dark', contextOptions: { reducedMotion: 'reduce' },
    } },
  ],
})
