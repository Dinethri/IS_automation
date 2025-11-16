import { Page } from '@playwright/test';

export async function placeOrder(
  
  page: Page,
  details: { name: string; country: string; city: string; card: string; month: string; year: string }
) {

  await page.click('a:has-text("Cart")');
  await page.click('button:has-text("Place Order")');
  await page.fill('#name', details.name);
  await page.fill('#country', details.country);
  await page.fill('#city', details.city);
  await page.fill('#card', details.card);
  await page.fill('#month', details.month);
  await page.fill('#year', details.year);
  await page.click('button:has-text("Purchase")');
}
