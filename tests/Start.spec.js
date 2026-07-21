const {test,expect} = require('@playwright/test');

test('open facebook', async ({ page }) => {
  await page.goto("https://facebook.com/");
  const title = await page.title();
  console.log(title);
  await expect(page).toHaveTitle("Facebook");
}
);