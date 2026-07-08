import { test, expect } from '@playwright/test';

test('Delayed Button Flow', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', {
      get: () => undefined,
    });
  });
  await page.goto(
    'https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9',
    { waitUntil: 'networkidle' }
  );

  const frame = page.frameLocator('iframe[title="Claude content"]');
  await frame.getByRole('button', { name: /Timing Challenges/i }).click();

  await frame.getByRole('button', { name: 'Start Process' }).click();
  const confirmButton = frame.getByRole('button', { name: 'Confirm Action' });

  await expect(confirmButton).toBeEnabled();

  await confirmButton.click();
  //await frame.getByRole('button', { name: 'Confirm Action' }).click();
  await expect(
    frame.getByText('Confirmations: 1')
  ).toBeVisible();
  //await page.pause();
});