import { expect, test, type Page } from '@playwright/test';

// Monitoring only runs on aalkc.com, so these tests open that address in the
// browser while every request to it is answered by the local build. Nothing
// reaches the live site or Datadog.
const LIVE = 'https://aalkc.com';
const INTAKE = 'browser-intake-us5-datadoghq.com';

test.skip(Boolean(process.env.SYNTHETIC_URL), 'tests a local build only');

// A film or photo may still be on its way when a test ends.
test.afterEach(({ page }) => page.unrouteAll({ behavior: 'ignoreErrors' }));

type RumEvent = Record<string, any>;

async function serveLive(page: Page, baseURL: string) {
  // Playwright marks its browser as automated; a visitor's browser is not.
  // The last batch goes out as a beacon, whose body Playwright cannot read;
  // without beacons the SDK falls back to fetch.
  await page.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false });
    Object.defineProperty(Navigator.prototype, 'sendBeacon', { value: undefined });
  });
  await page.route(`${LIVE}/**`, async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === '/api/quotes') return route.fulfill({ status: 500, json: { error: 'test_failure' } });
    return route.fulfill({ response: await route.fetch({ url: `${baseURL}${url.pathname}${url.search}` }) });
  });
}

async function openLive(page: Page, baseURL: string, path: string) {
  const events: RumEvent[] = [];
  const intakeUrls: string[] = [];
  await serveLive(page, baseURL);
  await page.route(`https://${INTAKE}/**`, (route) => {
    intakeUrls.push(route.request().url());
    for (const line of (route.request().postData() ?? '').split('\n')) if (line.trim()) events.push(JSON.parse(line));
    return route.fulfill({ status: 202, body: '' });
  });
  await page.goto(`${LIVE}${path}`);
  await page.waitForFunction(() => Boolean((window as any).DD_RUM?.getInternalContext?.()));
  return { events, intakeUrls };
}

// The SDK sends what it holds when the page is hidden. It ignores scripted
// events unless they carry this mark.
async function flush(page: Page, arrived: () => boolean) {
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
    document.dispatchEvent(Object.assign(new Event('visibilitychange', { bubbles: true }), { __ddIsTrusted: true }));
  });
  await expect.poll(arrived, { message: 'the expected events reach the Datadog intake' }).toBe(true);
}

test('reports page speed, errors, API calls and page changes without personal data', async ({ page, baseURL }) => {
  const { events, intakeUrls } = await openLive(page, baseURL!, '/contact?email=visitor@example.com&utm_source=google');
  const failed = () => events.find((event) => event.type === 'resource' && event.resource.url.endsWith('/api/quotes'));

  await page.locator('input[name="name"]').first().fill('Secret Visitor');
  await page.locator('input[name="phone"]').first().fill('0551234567');
  // The same call the enquiry form makes, answered with a failure.
  await page.evaluate(() => fetch('/api/quotes', { method: 'POST', body: '{"name":"Secret Visitor"}' }).then((response) => response.json()));
  await page.evaluate(() => { window.setTimeout(() => { throw new Error('monitoring test visitor@example.com'); }, 0); });
  await page.evaluate(() => { window.history.pushState({}, '', '/services'); });
  await page.waitForTimeout(500); // The SDK pairs a call with its timing 50 ms later.
  await flush(page, () => Boolean(failed()) && events.some((event) => event.type === 'error' && event.error.source === 'source')
    && events.some((event) => event.type === 'view' && event.view.url === `${LIVE}/services`));

  expect(intakeUrls.every((url) => new URL(url).hostname === INTAKE)).toBe(true);
  expect(failed()).toMatchObject({ service: 'aalkc-website', resource: { status_code: 500, method: 'POST' } });
  expect(failed()!.resource.duration).toBeGreaterThan(0);
  const firstPage = events.filter((event) => event.type === 'view' && event.view.loading_type === 'initial_load').at(-1)!;
  expect(firstPage.view.url).toBe(`${LIVE}/contact?utm_source=google`);
  expect(firstPage.view.first_contentful_paint).toBeGreaterThan(0);
  expect(firstPage.view.largest_contentful_paint).toBeGreaterThan(0);
  expect(firstPage.view.cumulative_layout_shift).toBeGreaterThanOrEqual(0);

  const sent = JSON.stringify(events);
  expect(sent).not.toContain('visitor@example.com');
  expect(sent).not.toContain('Secret Visitor');
  expect(sent).not.toContain('0551234567');
});

// The usual visit: one page, read for a few seconds, then left. The SDK's
// partial updates lost these timings when a batch filled up at the wrong moment.
test('reports paint times for a visit to a single page', async ({ page, baseURL }) => {
  const { events } = await openLive(page, baseURL!, '/services');
  // The SDK holds a page update for up to three seconds.
  await page.waitForTimeout(4500);
  await page.evaluate(() => window.dispatchEvent(Object.assign(new Event('beforeunload'), { __ddIsTrusted: true })));
  const views = () => events.filter((event) => /^view/.test(event.type));
  await expect.poll(() => views().length).toBeGreaterThan(0);
  await page.waitForTimeout(500);

  const view = Object.assign({}, ...views().map((event) => event.view));
  expect(view.first_contentful_paint).toBeGreaterThan(0);
  expect(view.largest_contentful_paint).toBeGreaterThan(0);
});

test('keeps an error thrown before the SDK has loaded', async ({ page, baseURL }) => {
  await page.addInitScript(() => {
    window.addEventListener('DOMContentLoaded', () => window.setTimeout(() => { throw new Error('early failure'); }, 0));
  });
  const { events } = await openLive(page, baseURL!, '/privacy');
  await flush(page, () => events.some((event) => event.type === 'error' && event.error.message.includes('early failure')));
});

test('leaves nothing on the device', async ({ page, context, baseURL }) => {
  const { events } = await openLive(page, baseURL!, '/');
  await flush(page, () => events.length > 0);
  expect(await context.cookies()).toEqual([]);
  const stored = await page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)]);
  expect(stored.filter((key) => /dd|datadog/i.test(key))).toEqual([]);
});

test('the site works when the SDK cannot be downloaded', async ({ page, baseURL }) => {
  const errors: string[] = [];
  let blocked = 0;
  page.on('pageerror', (error) => errors.push(error.message));
  await serveLive(page, baseURL!);
  await page.route(`${LIVE}/assets/main-*.js`, (route) => { blocked += 1; return route.abort(); });
  await page.goto(`${LIVE}/`);
  await expect.poll(() => blocked).toBe(1);
  await page.locator('nav[aria-label="Primary navigation"] a[href="/services"], a[href="/services"]').first().evaluate((link: HTMLElement) => link.click());
  await expect(page).toHaveURL(`${LIVE}/services`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(errors).toEqual([]);
});
