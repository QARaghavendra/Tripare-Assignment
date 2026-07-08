import { test, expect } from '@playwright/test';

test('Modal Confirmation Flow', async ({ page }) => {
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

  // Navigate to Responsive tab
  await frame.getByRole('button', { name: /Responsive/i }).click();

  // Verify initial result
  await expect(frame.getByTestId('modal-result')).toHaveText(/No action taken/i);

  // Open first modal
  await frame.getByTestId('open-modal').click();

  // Open nested modal
  await frame.getByTestId('show-nested').click();

  // Confirm in nested modal
  await frame.getByTestId('final-confirm').click();

  // Verify both modals are closed
  await expect(frame.getByTestId('open-modal')).toBeVisible();

  // Verify final result
  await expect(frame.getByTestId('modal-result')).toHaveText(/confirmed/i);

  //await page.pause();
});