const { test, expect } = require('@playwright/test');
test('legacy names render; saves update without a reload and survive refresh', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('inputValue', '["Legacy name"]'));
  await page.reload();
  await expect(page.getByText('Legacy name', {exact:true}).filter({visible:true})).toBeVisible();
  await page.evaluate(() => { window.saveSentinel = true; });
  await page.getByLabel('Username').fill('New name');
  await page.getByRole('button', {name:'Add', exact:true}).click();
  await expect(page.getByText('New name', {exact:true}).filter({visible:true})).toBeVisible();
  expect(await page.evaluate(() => window.saveSentinel)).toBe(true);
  await page.reload();
  await expect(page.getByText('New name', {exact:true}).filter({visible:true})).toBeVisible();
});
test('corrupt data is reported and remains untouched after attempted save', async ({page}) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('inputValue', '{broken'));
  await page.reload();
  await expect(page.getByRole('alert')).toContainText('Unable to read');
  await page.getByLabel('Username').fill('New name');
  await page.getByRole('button', {name:'Add', exact:true}).click();
  await expect(page.getByText(/Could not save/)).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('inputValue'))).toBe('{broken');
});
