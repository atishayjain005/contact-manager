const { test, expect } = require('@playwright/test');
test('legacy names render; saves update without a reload and survive refresh', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('inputValue', '["Legacy name"]'));
  await page.reload();
  await expect(page.getByText('1. Legacy name', {exact:true}).filter({visible:true})).toBeVisible();
  await page.evaluate(() => { window.saveSentinel = true; });
  await page.getByLabel('Username').fill('New name');
  await page.getByRole('button', {name:'Add', exact:true}).click();
  await expect(page.getByText('2. New name', {exact:true}).filter({visible:true})).toBeVisible();
  expect(await page.evaluate(() => window.saveSentinel)).toBe(true);
  await page.reload();
  await expect(page.getByText('2. New name', {exact:true}).filter({visible:true})).toBeVisible();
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
test('Enter validates whitespace and saves a trimmed name with focus retained', async ({page}) => {
  await page.goto('/');
  const input = page.getByLabel('Username');
  await input.fill('   ');
  await input.press('Enter');
  await expect(page.getByText('Enter at least 3 characters.')).toBeVisible();
  await expect(input).toBeFocused();
  await input.fill('  Keyboard User  ');
  await input.press('Enter');
  await expect(page.getByRole('status').filter({hasText:'Keyboard User'})).toHaveText('Keyboard User was added.');
  await expect(input).toBeFocused();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('inputValue')))).toEqual(['Keyboard User']);
});
test('clear supports cancellation and removes only contact data', async ({page}) => {
  await page.goto('/');
  await page.evaluate(() => { localStorage.setItem('inputValue', '["Keep until confirmed"]'); localStorage.setItem('other-app', 'preserve'); });
  await page.reload();
  await page.getByRole('button', {name:'Clear Data', exact:true}).click();
  await expect(page.getByRole('button', {name:'Cancel',exact:true})).toBeFocused();
  await page.keyboard.press('Escape');
  expect(await page.evaluate(() => localStorage.getItem('inputValue'))).toContain('Keep until confirmed');
  await page.getByRole('button', {name:'Clear Data', exact:true}).click();
  await page.getByRole('button', {name:'Clear saved users', exact:true}).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('button', {name:'Clear Data', exact:true})).toBeFocused();
  expect(await page.evaluate(() => localStorage.getItem('inputValue'))).toBeNull();
  expect(await page.evaluate(() => localStorage.getItem('other-app'))).toBe('preserve');
});
for (const width of [320, 768, 1280]) {
  test(`layout and user navigation remain usable at ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height:800});
    await page.goto('/');
    await page.getByLabel('Username').fill('A'.repeat(100));
    await page.getByLabel('Username').press('Enter');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const heading = await page.getByRole('heading', {name:'Add User'}).boundingBox();
    expect(heading.y).toBeGreaterThanOrEqual(56);
    if (width === 320) await page.getByRole('button', {name:'Open users'}).click();
    const user = page.getByRole('button', {name:/1\. A/}).filter({visible:true});
    await user.click();
    await page.getByRole('link', {name:'Add relation',exact:true}).filter({visible:true}).click();
    if (width === 320) await expect(page.locator('.MuiDrawer-modal')).toBeHidden();
    await expect(page.getByRole('heading', {name:'Add Relation'})).toBeVisible();
    await expect(page.getByRole('note')).toContainText('does not save a relationship');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({path:`/tmp/contact-manager-${width}.png`});
  });
}
test('another tab refreshes after save and clear', async ({page, context}) => {
  await page.goto('/');
  const other = await context.newPage();
  await other.goto('/');
  await page.getByLabel('Username').fill('Shared user');
  await page.getByLabel('Username').press('Enter');
  await expect(other.getByText('1. Shared user',{exact:true}).filter({visible:true})).toBeVisible();
  await other.getByRole('button', {name:'Clear Data',exact:true}).click();
  await other.getByRole('button', {name:'Clear saved users',exact:true}).click();
  await expect(page.getByText('No users yet. Add a name to get started.').filter({visible:true})).toBeVisible();
});
test('write failure preserves the draft and reports no success', async ({page}) => {
  await page.goto('/');
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new DOMException('Quota exceeded'); }; });
  await page.getByLabel('Username').fill('Unsaved draft');
  await page.getByLabel('Username').press('Enter');
  await expect(page.getByLabel('Username')).toHaveValue('Unsaved draft');
  await expect(page.getByText(/Could not save/)).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('inputValue'))).toBeNull();
});
