import { test, expect } from '@playwright/test';

test('login form validation', async ({ page }) => {
  await page.goto('https://example.com/login');
  
  // Test empty email validation
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.locator('text=Email is required')).toBeVisible();
});

test('successful login', async ({ page }) => {
  await page.goto('https://example.com/login');
  
  // Fill in credentials
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('input[name="password"]', 'password123');
  await page.click('button:has-text("Sign in")');
  
  // Verify redirect to dashboard
  await expect(page).toHaveURL(/\/dashboard/);
});

test('invalid credentials', async ({ page }) => {
  await page.goto('https://example.com/login');
  
  // Fill in invalid credentials
  await page.fill('input[name="email"]', 'wrong@example.com');
  await page.fill('input[name="password"]', 'wrongpassword');
  await page.click('button:has-text("Sign in")');
  
  // Verify error message
  await expect(page.locator('text=Invalid credentials')).toBeVisible();
});
