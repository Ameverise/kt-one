const { test, expect } = require('@playwright/test');

test.describe('Example.com E2E tests', () => {

  test('Step 1: page contains required text', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Example Domain');
    await expect(page.locator('p').first())
      .toContainText('This domain is for use in documentation examples');
  });

  test('Step 2: search form interaction (Wikipedia)', async ({ page }) => {
    await page.goto('https://en.wikipedia.org/wiki/Main_Page');

    const searchInput = page.locator('#searchInput');
    await expect(searchInput).toBeVisible({ timeout: 10000 });

    await searchInput.fill('Playwright');
    await searchInput.press('Enter');

    await expect(page).toHaveURL(/Playwright/, { timeout: 10000 });
    await expect(page.locator('h1#firstHeading')).toContainText('Playwright');
  });

  test('Step 3: navigate to another page', async ({ page }) => {
    await page.goto('/');
    await page.locator('a').first().click();

    await expect(page).toHaveURL('https://www.iana.org/help/example-domains');
    await expect(page.locator('h1')).toContainText('Example Domains');
  });

});