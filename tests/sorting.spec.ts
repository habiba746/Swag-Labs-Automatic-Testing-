import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
});

test('sort products by price low to high', async ({ page }) => {
  await page.selectOption('.product_sort_container', 'lohi');
  const prices = await page.locator('.inventory_item_price').allTextContents();
  const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));
  const sorted = [...numericPrices].sort((a, b) => a - b);
  expect(numericPrices).toEqual(sorted);
});