import { test, expect } from '@playwright/test';

test('Dynamic ID Handling', async ({ page }) => {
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
  await frame.getByRole('button', { name: /Flaky Selectors/i }).click();

  await frame.getByTestId('regenerate-ids').click();

  await frame.getByText('Beta').click();

  await expect(frame.getByText('Selected: Beta')).toBeVisible();
  //await page.pause();
});