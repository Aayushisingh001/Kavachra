import { test, expect } from '@playwright/test';

test('Redaction and workspace reset', async ({ page }) => {
  await page.goto('http://127.0.0.1:8006');
  await page.locator('#source').fill('Contact demo@example.com');
  await page.locator('#scan').click();
  await expect(page.locator('#result')).toHaveValue(
    'Contact [EMAIL REDACTED]'
  );
  await page.locator('#save').click();
  await page.locator('#clear').click();
  await expect(page.locator('#source')).toHaveValue('');
  await expect(page.locator('#result')).toHaveValue('');
});