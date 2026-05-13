import { test, expect } from '@playwright/test';

test('Navigate to TD Bank and click a link', async ({ page }) => {
  // Navigate to TD Bank website
  await page.goto('https://www.tdbank.com');
  
  // Wait for page to load
  await page.waitForLoadState('networkidle');
  
  // Click on the first available link (e.g., a navigation link)
  const link = page.locator('a').first();
  
  // Verify the link exists
  await expect(link).toBeVisible();
  
  // Click on the link
  await link.click();
  
  // Verify that we've navigated to a new page
  await expect(page).toHaveURL(/.*td.*/, { timeout: 5000 });
});
