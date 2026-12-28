import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

/**
 * Adresse der Website.
 * Beim Umzug auf eine eigene Domain: SITE anpassen und BASE auf '/' setzen.
 */
const SITE = 'https://moha-01.github.io';
const BASE = '/green-bites';

// Nur für die Browsertests: ersetzt Geschäftsdaten und Speisekarte durch
// vollständige Testdaten. Ohne E2E=1 hat das keinerlei Wirkung.
const e2e = process.env.E2E === '1';
const fixture = (name: string) =>
  fileURLToPath(new URL(`./tests/fixtures/${name}.ts`, import.meta.url));

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  outDir: e2e ? './dist-e2e' : './dist',
  devToolbar: { enabled: false },
  vite: {
    plugins: e2e
      ? [
          {
            name: 'green-bites-testdaten',
            enforce: 'pre',
            resolveId(source: string) {
              const match = source.match(/data\/(business|menu)$/);
              return match ? fixture(match[1]!) : undefined;
            },
          },
        ]
      : [],
  },
});
