import { expect, test, type Page } from '@playwright/test';

// Mittwoch, 6. Januar 2027, 10 Uhr
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-06T10:00:00+01:00'));
  await page.goto('/green-bites/speisekarte');
});

const openCart = (page: Page) => page.getByRole('button', { name: /^Warenkorb/ }).click();

async function fill(page: Page, time = '12:30') {
  await page.getByLabel('Name').fill('Jörg & Söhne');
  await page.getByLabel('Uhrzeit').fill(time);
  await page.getByLabel('Anmerkung').fill('Ohne Zwiebeln, 100 % scharf');
}

test('Bestellung per WhatsApp, Warenkorb übersteht Neuladen', async ({ page, context }) => {
  await context.route('https://wa.me/**', (route) => route.fulfill({ body: 'ok' }));
  await page.getByRole('button', { name: 'Ofengemüse hinzufügen' }).click();
  await page.getByRole('button', { name: 'fritz-kola hinzufügen', exact: true }).click();
  await page.reload();
  await expect(page.locator('[data-cart-count]')).toHaveText('2');

  await openCart(page);
  const cart = page.getByRole('dialog');
  await cart.getByRole('button', { name: 'Ofengemüse: eins mehr' }).click();
  await expect(cart.getByRole('button', { name: 'Ofengemüse: eins mehr' })).toBeFocused();
  await expect(page.locator('[data-deposit]')).toHaveText(/^0,15\s€$/);
  await expect(page.locator('[data-total]')).toHaveText(/^31,75\s€$/);

  await fill(page);
  const [popup] = await Promise.all([
    context.waitForEvent('page'),
    cart.getByRole('button', { name: 'Per WhatsApp senden' }).click(),
  ]);
  await popup.waitForURL('https://wa.me/**');
  const url = new URL(popup.url());
  expect(url.pathname).toBe('/491700000000');
  const text = url.searchParams.get('text')!;
  for (const part of ['2 × Ofengemüse (27,80 €)', 'Summe: 31,75 €', 'Jörg & Söhne', '06.01.2027, 12:30 Uhr', '100 % scharf']) {
    expect(text).toContain(part);
  }

  await cart.getByRole('button', { name: 'Abgeschickt, Warenkorb leeren' }).click();
  await expect(cart.getByText('Hier ist noch nichts drin.')).toBeVisible();
  await page.reload();
  await expect(page.locator('[data-cart-count]')).toBeHidden();
});

test('Bestellung per E-Mail', async ({ page }) => {
  await page.getByRole('button', { name: 'Linsensuppe hinzufügen' }).click();
  await openCart(page);
  await fill(page);
  await page.getByRole('button', { name: 'Per E-Mail senden' }).click();
  const link = await page.getByRole('link', { name: 'Nachricht öffnen' }).getAttribute('href');
  expect(link).toMatch(/^mailto:test@example\.com\?subject=/);
  expect(decodeURIComponent(link!)).toContain('1 × Linsensuppe (7,50 €)');
});

test('fehlende Angaben und falsche Zeiten werden erklärt', async ({ page }) => {
  await page.getByRole('button', { name: 'Halva hinzufügen' }).click();
  await openCart(page);
  const send = page.getByRole('button', { name: 'Per WhatsApp senden' });
  await send.click();
  await expect(page.getByText('Bitte gib deinen Namen an.')).toBeVisible();
  await expect(page.getByLabel('Name')).toBeFocused();

  await fill(page, '22:00');
  await send.click();
  await expect(page.getByText('Am Mittwoch haben wir 11:30–20:00 Uhr geöffnet.')).toBeVisible();
  await expect(page.locator('[data-sent]')).toBeHidden();

  await page.getByLabel('Tag', { exact: true }).fill('2027-01-11');
  await send.click();
  await expect(page.getByText('Am Montag haben wir geschlossen.')).toBeVisible();
});

test('komplett per Tastatur bedienbar', async ({ page }) => {
  const add = page.getByRole('button', { name: 'Halva hinzufügen' });
  await add.focus();
  await page.keyboard.press('Enter');
  await expect(add).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Space');
  await expect(page.locator('[data-cart-count]')).toBeHidden();
  await expect(add).toBeFocused();

  await page.getByRole('button', { name: /^Warenkorb/ }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.getByRole('button', { name: /^Warenkorb/ })).toBeFocused();
});
