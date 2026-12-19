import { test, expect } from '@playwright/test';

const pages = ['/', '/services/', '/gallery/', '/about/', '/contact/', '/book/'];

for (const path of pages) {
  test(`${path} loads with a title, description and a Book link`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(/Gold Class/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
    await expect(page.locator('h1')).toHaveCount(1);
    // Every page offers a way to book (the Book page offers a phone link).
    const book = page.locator('a[href="/book/"], a[href^="tel:"]');
    await expect(book.first()).toBeAttached();
  });

  test(`${path} has no horizontal scroll`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test(`${path} has no broken images`, async ({ page }) => {
    await page.goto(path);
    const broken = await page.$$eval('img', (imgs) =>
      imgs.filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').map((i) => i.src),
    );
    expect(broken).toEqual([]);
  });
}

test('Book now is visible above the fold', async ({ page, isMobile }) => {
  await page.goto('/');
  const selector = isMobile ? '.mobile-book' : '.nav__desktop .nav__book';
  await expect(page.locator(selector)).toBeInViewport();
});

test('mobile menu opens and links work', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/');
  await page.locator('.nav__mobile summary').click();
  await page.locator('.nav__mobile nav a', { hasText: 'Services' }).click();
  await expect(page).toHaveURL(/\/services\/$/);
});

test('phone number is a tap-to-call link', async ({ page }) => {
  await page.goto('/contact/');
  await expect(page.locator('main a[href^="tel:+61"]').first()).toBeVisible();
});

test('services page lists every category with prices', async ({ page }) => {
  await page.goto('/services/');
  await expect(page.locator('.menu__group')).toHaveCount(7);
  await expect(page.locator('.menu__price').first()).toHaveText(/\$\d+/);
});

test('booking area shows the Square widget or a clear fallback', async ({ page }) => {
  await page.goto('/book/');
  const booking = page.getByTestId('booking');
  const hasWidget = await booking.locator('script[src*="square.site"], script[src*="squareup.com"]').count();
  if (!hasWidget) {
    await expect(booking).toContainText('call us');
  }
});

test('unknown page returns 404 with a way home', async ({ page }) => {
  const res = await page.goto('/does-not-exist/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible();
});
