import AxeBuilder from '@axe-core/playwright';
import { existsSync } from 'node:fs';
import { test, expect } from '../fixtures/test.fixture';

test('intercepts a product-list request with a deterministic mocked response', async ({ page }) => {
  await page.route('**/api/productsList', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ products: [{ id: 999, name: 'Mock Product' }] }),
    });
  });

  await page.goto('/');
  const response = await page.evaluate(async () => {
    const result = await fetch('/api/productsList', { method: 'POST' });
    return result.json();
  });

  expect(response).toEqual({ products: [{ id: 999, name: 'Mock Product' }] });
});

test('runs an axe accessibility scan and reports critical violations', async ({ page }, testInfo) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  await testInfo.attach('axe-accessibility-results', {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });

  const criticalViolations = results.violations.filter((violation) => violation.impact === 'critical');
  expect(criticalViolations, 'critical accessibility violations').toEqual([]);
});

test('visual baseline matches the stable home-page header', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'Visual baselines are maintained for Chromium.');
  const baselinePath = testInfo.snapshotPath('home-header.png');
  test.skip(
    testInfo.config.updateSnapshots === 'none' && !existsSync(baselinePath),
    'Create the initial visual baseline with npm run test:visual:update.',
  );

  await page.goto('/');
  const header = page.locator('#header');
  await expect(header).toBeVisible();
  await expect(header).toHaveScreenshot('home-header.png');
});
