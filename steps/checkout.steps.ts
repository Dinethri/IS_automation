import { Given, When, Then } from '@cucumber/cucumber';
import { expect, Page } from '@playwright/test';
import { login } from '../helpers/auth';
import { addToCart } from '../helpers/cart';
import { placeOrder } from '../helpers/orders';
import { chromium } from 'playwright';

let page: any;

Given('I open the Product Store website', async function () {

  const browser = await chromium.launch({ headless: true });
  page = await browser.newPage();
  await page.goto('https://www.demoblaze.com');
});

When('I login with valid credentials', async function () {
  
  await login(page, { username: 'test', password: 'test' });
});

When('I select the {string} product', async function (productName: string) {

  await page.click(`a:has-text("${productName}")`);
  await expect(page.locator('.name')).toHaveText(productName);
});

When('I add it to the cart', async function () {

  await addToCart(page);
});

When('I place the order with valid details', async function () {

  await placeOrder(page, {
    name: 'Test User',
    country: 'Singapore',
    city: 'Singapore',
    card: '4111111111111111',
    month: '12',
    year: '2025'
  });
});

Then('I should see a {string} message', async function (message: string) {
  
  await expect(page.locator('.sweet-alert')).toContainText(message);
});
