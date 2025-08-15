import { test, expect } from '@playwright/test';

test.describe('Database End-to-End Tests', () => {
  test('should allow user to login and see dashboard', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    await page.waitForSelector('#dashboard');
    expect(await page.isVisible('#dashboard')).toBe(true);
  });

  test('should create a new project and see it in the list', async ({ page }) => {
    await page.goto('http://localhost:3000/projects');
    await page.click('button#create-project');
    await page.fill('input[name="name"]', 'E2E Test Project');
    await page.fill('textarea[name="description"]', 'E2E Project Description');
    await page.click('button[type="submit"]');
    await page.waitForSelector(`text=E2E Test Project`);
    expect(await page.isVisible(`text=E2E Test Project`)).toBe(true);
  });

  // Additional end-to-end tests...
});