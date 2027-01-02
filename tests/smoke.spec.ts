import { test, expect } from '@playwright/test';
import { business } from '../src/data/business';
import { reviews } from '../src/data/reviews';

const pages = ['/', '/services/', '/gallery/', '/about/', '/contact/', '/book/', '/gift-cards/'];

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

test('a booking button is on the first screen', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero a[href="/book/"]')).toBeInViewport();
});

test('phone: floating Book now hides at the top and next to other booking buttons', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phones only');
  await page.goto('/');
  const pill = page.locator('.mobile-book');
  await expect(pill).toBeHidden();
  await page.locator('.reviews h2').scrollIntoViewIfNeeded();
  await expect(pill).toBeVisible();
  await page.locator('.cta a[href="/book/"]').scrollIntoViewIfNeeded();
  await expect(pill).toBeHidden();
});

test('gold lines draw when scrolled into view', async ({ page }) => {
  await page.goto('/');
  const rule = page.locator('.story [data-rule]');
  await expect(rule).not.toHaveClass(/is-drawn/);
  await page.locator('.story h2').scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 300);
  await expect(rule).toHaveClass(/is-drawn/);
});

test('top menu has a Book now button on every page', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'desktop menu only');
  for (const path of ['/', '/services/', '/contact/']) {
    await page.goto(path);
    await expect(page.locator('.nav__desktop a[href="/book/"]', { hasText: 'Book now' })).toBeVisible();
  }
});

test('booking help text has a space before the call link', async ({ page }) => {
  await page.goto('/book/');
  await expect(page.locator('.fallback')).toContainText('not loading? Call');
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

test('contact page has directions and call buttons, and only one map', async ({ page }) => {
  await page.goto('/contact/');
  const actions = page.locator('main .actions');
  await expect(actions.getByRole('link', { name: 'Get directions' })).toHaveAttribute('href', /google\.com\/maps\/dir/);
  await expect(actions.getByRole('link', { name: 'Call us' })).toHaveAttribute('href', /^tel:\+61/);
  await expect(page.locator('footer [data-map-src]')).toHaveCount(0);
});

test('gift cards page says how long cards last and has no floating Book now', async ({ page }) => {
  await page.goto('/gift-cards/');
  await expect(page.locator('main')).toContainText('at least 3 years');
  await expect(page.locator('.mobile-book')).toHaveCount(0);
});

test('services page shows "From" at the top of every price column', async ({ page }) => {
  await page.goto('/services/');
  await expect(page.locator('.menu__group .menu__from:first-of-type')).toHaveCount(7);
  await expect(page.locator('.menu__from').first()).toBeVisible();
});

test('homepage signature prices sit on one line', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'cards are stacked on phones');
  for (const width of [1440, 1024, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const tops = await page.locator('.signature__price').evaluateAll((els) => els.map((e) => (e as HTMLElement).offsetTop));
    expect(Math.max(...tops) - Math.min(...tops)).toBeLessThanOrEqual(1);
  }
});

test('every price says "from"', async ({ page }) => {
  for (const [path, selector] of [['/', '.signature__price'], ['/services/', '.menu__price']]) {
    await page.goto(path);
    const prices = await page.locator(selector).allTextContents();
    expect(prices.length).toBeGreaterThan(2);
    for (const p of prices) expect(p.trim()).toMatch(/^from \$\d+/);
    // No bare dollar amount anywhere else in the page text either.
    const text = (await page.locator('main').textContent())!.replace(/\s+/g, ' ');
    expect(text.match(/(?<!from )\$\d+/gi)).toBeNull();
  }
});

test('booking area shows the Square widget or a clear fallback', async ({ page }) => {
  await page.goto('/book/');
  const booking = page.getByTestId('booking');
  const hasWidget = await booking.locator('script[src*="square.site"], script[src*="squareup.com"]').count();
  if (!hasWidget) {
    await expect(booking).toContainText('call us');
  }
});

test('scroll animations reveal content', async ({ page }) => {
  await page.goto('/');
  const title = page.locator('.art h2');
  await title.scrollIntoViewIfNeeded();
  await expect(title).toHaveClass(/is-visible/);
  await expect(title).toHaveCSS('opacity', '1', { timeout: 3000 });
});

test('photo carousel arrows move the slides', async ({ page }) => {
  await page.goto('/');
  const track = page.locator('[data-track]');
  await track.scrollIntoViewIfNeeded();
  await page.locator('[data-carousel]').hover();
  await page.locator('[data-next]').click();
  await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

test('footer map loads only when tapped (keeps pages fast)', async ({ page }) => {
  await page.goto('/services/');
  const footer = page.locator('footer');
  await expect(footer.locator('iframe')).toHaveCount(0);
  await footer.locator('[data-map-src]').click();
  await expect(footer.locator('iframe')).toHaveAttribute('src', /google\.com\/maps/);
});

test('footer opening hours show am/pm', async ({ page }) => {
  await page.goto('/');
  const hours = page.locator('.footer__hours');
  await expect(hours).toContainText('9:30am – 6:00pm');
  await expect(hours).toContainText('10:00am – 4:00pm');
});

test('homepage shows the real Google reviews with stars and a link to Google', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('.reviews');
  await expect(section.locator('.reviews__card')).toHaveCount(6);
  await expect(section).toContainText('Loved by Banyo locals');
  // No rating or review count in the text: they go out of date (the Google map shows them live).
  await expect(section).not.toContainText(/based on \d+/i);
  // Cards don't name the customer.
  for (const r of reviews) await expect(section).not.toContainText(r.name);
  await expect(section.getByRole('link', { name: /read more reviews/i })).toHaveAttribute('href', /google\.com\/maps/);
});

test('a long review opens in full and closes again', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('.reviews__card').first();
  const text = card.locator('blockquote');
  const more = card.locator('[data-review-more]');
  await more.scrollIntoViewIfNeeded();
  const short = (await text.boundingBox())!.height;
  await more.click();
  await expect(more).toHaveText('Show less');
  expect((await text.boundingBox())!.height).toBeGreaterThan(short);
  await more.click();
  await expect(more).toHaveText('Read full review');
});

test('homepage opens with the shop front photo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero__photo img')).toHaveAttribute('alt', /shop front/);
  await expect(page.locator('.hero__photo img')).toBeInViewport();
});

test('shop front photo stays still while the page scrolls (desktop only)', async ({ page, isMobile }) => {
  await page.goto('/');
  const img = page.locator('.hero__photo img');
  const before = (await img.boundingBox())!.y;
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
  await expect.poll(async () => Math.round(before - (await img.boundingBox())!.y)).toBe(isMobile ? 300 : 0);
});

test('footer keeps "221 Tufnell Road" on one line', async ({ page }) => {
  await page.goto('/');
  const road = page.locator('.footer__road');
  await expect(road).toHaveText('221 Tufnell Road,');
  expect(await road.evaluate((el) => el.getClientRects().length)).toBe(1);
});

test('gallery shows every photo with a description, and no removed duplicates', async ({ page }) => {
  await page.goto('/gallery/');
  const imgs = page.locator('main .grid img');
  await expect(imgs).toHaveCount(11);
  for (const alt of await imgs.evaluateAll((els) => els.map((e) => e.getAttribute('alt') ?? ''))) {
    expect(alt.length).toBeGreaterThan(10);
  }
  const html = await page.content();
  for (const removed of ['red-cow-print-stiletto', 'cow-print-landscape', 'red-black-almond-landscape', 'classic-red-stiletto', 'gold-foil-french-almond', 'gold-chrome-french', 'mixed-art-long-coffin', 'hero-red-cow-print']) {
    expect(html).not.toContain(removed);
  }
});

test('reviews slider shows a few at a time and the arrows move it', async ({ page, isMobile }) => {
  await page.goto('/');
  const track = page.locator('[data-review-track]');
  await track.scrollIntoViewIfNeeded();
  const prev = page.locator('[data-review-prev]');
  const next = page.locator('[data-review-next]');
  await expect(prev).toBeDisabled();
  const visible = await track.evaluate((el) => {
    const box = el.getBoundingClientRect();
    return Array.from(el.children).filter((c) => {
      const r = c.getBoundingClientRect();
      return r.left >= box.left - 2 && r.right <= box.right + 2;
    }).length;
  });
  expect(visible).toBe(isMobile ? 1 : 3);
  await next.click();
  await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  await expect(prev).toBeEnabled();
});

test('gift card section says Banyo only whenever it is shown', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('section.gift');
  if (await section.count()) {
    await expect(section.locator('.gift__note')).toHaveText(/Gold Class Nails Banyo only/i);
    await expect(section.locator('.gift__note')).toBeVisible();
  }
});

test('gift card links go to Square or the gift cards page', async ({ page }) => {
  await page.goto('/');
  const gift = page.locator('a', { hasText: /gift card/i });
  const count = await gift.count();
  for (let i = 0; i < count; i++) {
    await expect(gift.nth(i)).toHaveAttribute('href', /^(https:\/\/|\/gift-cards\/$)/);
  }
});

test('gift cards page says Banyo only, emailed instantly, and links to Square', async ({ page }) => {
  await page.goto('/gift-cards/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('main')).toContainText(/Gold Class Nails Banyo only/i);
  await expect(page.locator('main')).toContainText(/delivered instantly by email/i);
  const buy = page.getByRole('link', { name: /buy an egift card/i }).first();
  await expect(buy).toHaveAttribute('href', business.giftCardUrl);
});

test('Gift Cards is in the menu', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.locator('.nav__mobile summary').click();
  const nav = page.locator(isMobile ? '.nav__mobile nav' : '.nav__desktop');
  await nav.getByRole('link', { name: 'Gift Cards' }).click();
  await expect(page).toHaveURL(/\/gift-cards\/$/);
});

test('unknown page returns 404 with a way home', async ({ page }) => {
  const res = await page.goto('/does-not-exist/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible();
});
