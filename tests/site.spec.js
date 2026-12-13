
const { test, expect } = require('@playwright/test');

const SITE_URL =
  'https://bandarban-gym-and-sports-zone.vercel.app/';

// TEST 1: Homepage and section initialization
test('Homepage loads all five sections', async ({ page }) => {
  const messages = [];

  page.on('console', msg => {
    messages.push(msg.text());
  });

  await page.goto(SITE_URL);

  await expect(page.locator('body'))
    .toContainText(/BANDARBAN GYM/i);

  await expect.poll(
    () => messages.some(msg =>
      msg.includes('All five sections loaded successfully.')
    ),
    { timeout: 20000 }
  ).toBe(true);
});

// TEST 2: JavaScript runtime errors
test('No uncaught JavaScript errors', async ({ page }) => {
  const errors = [];

  page.on('pageerror', error => {
    errors.push(error.message);
  });

  await page.goto(SITE_URL);

  await expect(page.locator('body'))
    .toContainText(/BANDARBAN GYM/i);

  await page.waitForTimeout(2000);

  expect(errors).toEqual([]);
});

// TEST 3: Mobile responsiveness
test('Mobile layout has no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({
    width: 390,
    height: 844
  });

  await page.goto(SITE_URL);

  await expect(page.locator('body'))
    .toContainText(/BANDARBAN GYM/i);

  await expect.poll(
    () => page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    )
  ).toBe(true);
});

// TEST 4: Image loading
test('All HTML images load successfully', async ({ page }) => {
  await page.goto(SITE_URL);

  const images = await page.locator('img').all();

  expect(images.length).toBeGreaterThan(0);

  for (const img of images) {
    await img.scrollIntoViewIfNeeded();

    await expect.poll(
      () => img.evaluate(el => el.complete),
      { timeout: 10000 }
    ).toBe(true);

    const result = await img.evaluate(el => ({
      loaded: el.naturalWidth > 0,
      src: el.currentSrc || el.src
    }));

    expect(
      result.loaded,
      `Image failed to load: ${result.src}`
    ).toBe(true);
  }
});
