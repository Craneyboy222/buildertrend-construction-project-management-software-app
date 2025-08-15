import { test, expect } from '@playwright/test';

// User end-to-end tests
test.describe('User Management', () => {
  test('should view user profile', async ({ page }) => {
    await page.goto('/profile');
    await expect(page.locator('h1')).toContainText('Test User');
    await expect(page.locator('p.email')).toContainText('testuser@example.com');
  });

  test('should update user profile', async ({ page }) => {
    await page.goto('/profile');
    await page.fill('input[name="name"]', 'Updated User');
    await page.click('button#save');
    await expect(page.locator('h1')).toContainText('Updated User');
  });

  test('should delete user account', async ({ page }) => {
    await page.goto('/profile');
    await page.click('button#delete-account');
    await page.click('button#confirm-delete');
    await expect(page).toHaveURL('/register');
  });
});