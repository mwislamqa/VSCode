/**
 * Test scenario to verify user login functionality
 * 
 * This test performs the following steps:
 * 1. Navigates to the Sauce Demo application
 * 2. Enters the standard_user username
 * 3. Enters the secret_sauce password
 * 4. Clicks the login button
 * 5. Verifies successful login by checking:
 *    - URL contains 'inventory'
 *    - 'Products' text is visible
 *    - 'Add to cart' button is visible
 * 
 * @test {login scenario}
 * @param {Page} page - The Playwright page object for interacting with the browser
 * @returns {Promise<void>}
 */
import { test, expect } from '@playwright/test';
//const {test, expect} = require('@playwright/test');

test('login scenario', async ({ page }) => {
  // 1. Navigate to application
   await page.goto('https://www.saucedemo.com/');

  // 2. Enter username
  await page.getByPlaceholder('Username').fill('standard_user');
 // await page.fill('[data-test="username"]', 'standard_user');

  // 3. Enter password
  await page.getByPlaceholder('Password').fill('secret_sauce');
  // await page.fill('[data-test="password"]', 'secret_sauce');

  // 4. Click login button
  await page.getByRole('button', { name: /login/i }).click();
  //await page.click('[data-test="login-button"]');
 //await page.close();
  // 5. Verify user login successfully
  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText('Products')).toBeVisible();
  await expect( page.locator("(//button[text()='Add to cart'])[1]")).toBeVisible();
  expect(page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')).toBeVisible();

  const button = page.locator(".btn.btn_primary.btn_small.btn_inventory").first();
  await expect(button).toHaveText('Add to cart');
  //await page.close();
});
