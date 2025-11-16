import { test, expect } from '@playwright/test';

test('Validate API response for product list', async ({ page }) => {

  const [response] = await Promise.all([
    page.waitForResponse(res => res.url().includes('entries') && res.status() === 200),
    page.goto('https://www.demoblaze.com'),
  ]);
  const data = await response.json();
  expect(response.status()).toBe(200);
  expect(data.Items.length).toBeGreaterThanOrEqual(5);
});
