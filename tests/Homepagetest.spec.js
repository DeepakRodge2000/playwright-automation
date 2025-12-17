const { test, expect } = require('@playwright/test');

test('home page', async ({ page }) => {

  await page.goto('https://demoblaze.com/index.html');

  // Get Page Title
  const pageTitle = await page.title();
  console.log('Page title is:', pageTitle);

  await expect(page).toHaveTitle('STORE');

  // Get Page URL
  const pageURL = page.url();
  console.log('Page URL is:', pageURL);

  await expect(page).toHaveURL('https://demoblaze.com/index.html');

});
