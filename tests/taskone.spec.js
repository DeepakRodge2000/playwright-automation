// @ts-check
const { test, expect } = require('@playwright/test');

test('Task One - Demo website login page title verification', async ({ page }) => {

  // Step 1: Open Demo website
  await page.goto('https://demoblaze.com/index.html');

  // Step 2: Navigate to Login page
  await page.click('#login2');   // Login button
  await page.waitForSelector('#logInModal', { state: 'visible' });

  // Step 3: Verify page title
  await expect(page).toHaveTitle('STORE');

});
