import { Page, expect } from '@playwright/test';

export async function login(page: Page, credentials: { username: string; password: string }) {
  
  await page.click('#login2');
  await page.fill('#loginusername', credentials.username);
  await page.fill('#loginpassword', credentials.password);
  await page.click('button:has-text("Log in")');
  await expect(page.locator('#nameofuser')).toContainText(credentials.username);
}
