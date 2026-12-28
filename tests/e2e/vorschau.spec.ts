import { expect, test } from '@playwright/test';

const pages = ['', 'speisekarte', 'impressum', 'datenschutz'];

test('alle Seiten laden fehlerfrei, sind noindex und haben gültige interne Links', async ({ page, request }) => {
  const failed: string[] = [];
  page.on('response', (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`));
  page.on('pageerror', (e) => failed.push(String(e)));
  page.on('request', (r) => !r.url().startsWith('http://localhost') && !r.url().startsWith('data:') && failed.push(`extern: ${r.url()}`));

  const targets = new Set<string>();
  for (const path of pages) {
    await page.goto(`/green-bites/${path}`);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('h1')).toHaveCount(1);
    const urls = await page.$$eval('a[href], link[href], img[src]', (els) =>
      els.map((e) => (e as HTMLAnchorElement).href || (e as HTMLImageElement).src),
    );
    urls.filter((u) => u.startsWith('http://localhost')).forEach((u) => targets.add(u));
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    targets.add(new URL(new URL(og!).pathname, page.url()).href);
  }
  for (const url of targets) {
    expect(new URL(url).pathname).toMatch(/^\/green-bites\//);
    expect((await request.get(url)).status(), url).toBe(200);
    const hash = new URL(url).hash.slice(1);
    if (hash) expect(await (await request.get(url)).text()).toContain(`id="${hash}"`);
  }
  expect(failed).toEqual([]);
});

test('unbekannte Adresse zeigt die eigene Fehlerseite', async ({ page }) => {
  const response = await page.goto('/green-bites/gibt-es-nicht');
  expect(response!.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Diese Seite gibt es nicht.');
});

test('Speisekarte zeigt zu jedem Gericht einen Bildplatz und keinen Warenkorb', async ({ page }) => {
  await page.goto('/green-bites/speisekarte');
  await expect(page.locator('.dish')).toHaveCount(28);
  await expect(page.locator('.dish .photo')).toHaveCount(17);
  await expect(page.locator('main button')).toHaveCount(0);
  await expect(page.getByText(/Warenkorb|Hinzufügen/)).toHaveCount(0);

  for (const image of await page.locator('.photo img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty('complete', true);
    expect(await image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    expect(await image.getAttribute('alt')).toBeTruthy();
  }
});

test('Sprungleiste markiert die sichtbare Kategorie', async ({ page }) => {
  await page.goto('/green-bites/speisekarte');
  const active = page.locator('.menu-nav a[aria-current]');
  for (const name of ['Getränke', 'Warme Gerichte', 'Suppen', 'Dessert']) {
    await page.locator('.menu-nav').getByRole('link', { name }).click();
    await expect(active).toHaveText(name);
  }
  await page.getByRole('heading', { name: 'fritz-mate' }).scrollIntoViewIfNeeded();
  await expect(active).toHaveText('Getränke');
});

for (const width of [320, 375, 768, 1440]) {
  test(`kein seitliches Scrollen bei ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of pages) {
      await page.goto(`/green-bites/${path}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}
