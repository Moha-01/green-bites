import { expect, test } from '@playwright/test';

test('nach der Eröffnung stehen Kontaktdaten statt Platzhaltern da', async ({ page }) => {
  for (const path of ['', 'speisekarte', 'impressum', 'datenschutz']) {
    await page.goto(`/green-bites/${path}`);
    await expect(page.locator('.todo')).toHaveCount(0);
  }
  await page.goto('/green-bites/');
  await expect(page.getByRole('link', { name: '+49 30 0000000' })).toHaveAttribute('href', 'tel:+49300000000');
  await expect(page.getByRole('link', { name: '+49 170 0000000' })).toHaveAttribute('href', 'https://wa.me/491700000000');
  await expect(page.locator('.visit').getByRole('link', { name: 'test@example.com' })).toHaveAttribute('href', 'mailto:test@example.com');
  await expect(page.getByText('11:30–14:30, 17:00–21:00')).toBeVisible();
});
