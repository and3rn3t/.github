import { expect, test } from '@playwright/test';

test('a browser starts and draws a page', async ({ page }) => {
  await page.setContent('<h1>It works</h1>');
  await expect(page.getByRole('heading')).toHaveText('It works');
});
