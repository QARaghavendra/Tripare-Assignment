import { test, expect } from '@playwright/test';

test('Conditional Login Flow', async ({ page }) => {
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
  // Navigate to Flaky Selectors
  await frame.getByRole('button', { name: /Flaky Selectors/i }).click();

  // Login as Admin
  await frame.getByTestId('login-admin').click();

  // Verify Admin dashboard
  await expect(frame.getByText('🔐 Admin Panel')).toBeVisible();
  await expect(frame.getByText('You have elevated privileges')).toBeVisible();

  // Logout
  await frame.getByTestId('logout-button').click();

  // Login as Standard User
  await frame.getByTestId('login-standard').click();

  // Verify Standard dashboard
  await expect(frame.getByText('👤 User Dashboard')).toBeVisible();
  await expect(frame.getByText('Standard access level')).toBeVisible();

  // Verify Admin Panel is NOT visible
  await expect(frame.getByText('🔐 Admin Panel')).not.toBeVisible();

  await page.pause();
});