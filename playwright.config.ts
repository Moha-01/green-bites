import { defineConfig } from '@playwright/test';

// Zwei Builds: "vorschau" ist die echte Website, "offen" läuft mit erfundenen Testdaten.
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  timeout: 20_000,
  use: { locale: 'de-DE', timezoneId: 'Europe/Berlin' },
  projects: [
    { name: 'vorschau', testMatch: 'vorschau.spec.ts', use: { baseURL: 'http://localhost:4331' } },
    { name: 'offen', testMatch: 'bestellung.spec.ts', use: { baseURL: 'http://localhost:4332' } },
  ],
  webServer: [
    {
      command: 'npx astro build && node tests/server.mjs dist 4331',
      url: 'http://localhost:4331/green-bites/',
    },
    {
      command: 'npx astro build && node tests/server.mjs dist-e2e 4332',
      url: 'http://localhost:4332/green-bites/',
      env: { E2E: '1' },
    },
  ],
});
