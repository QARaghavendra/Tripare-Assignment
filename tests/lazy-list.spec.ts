import { test, expect } from '@playwright/test';

test('Load and Verify List Items', async ({ page }) => {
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
  const loadMoreButton = frame.getByTestId('load-more');

  for (let i = 0; i < 3; i++) {
    await loadMoreButton.click();
    await expect(loadMoreButton).toBeEnabled();
  }

  const items = frame.locator('[data-testid^="list-item-"]');

  await expect(items).toHaveCount(15);

  await expect(frame.getByText('active').first()).toBeVisible();
  await expect(frame.getByText('pending').first()).toBeVisible();
  //await page.pause();
});