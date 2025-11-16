import { Page, expect } from '@playwright/test';

export async function addToCart(page: Page) {
  
  await page.click('a:has-text("Add to cart")');
  await page.waitForEvent('dialog').then(dialog => dialog.accept());
  await expect(page.locator('a:has-text("Cart")')).toBeVisible();
}
