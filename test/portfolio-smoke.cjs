const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  for (const width of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto('http://127.0.0.1:4010/', { waitUntil: 'networkidle' });
    const initialTheme = await page.locator('html').getAttribute('data-theme');
    await page.locator('.theme-toggle').click();
    const changedTheme = await page.locator('html').getAttribute('data-theme');
    if (changedTheme === initialTheme) throw Error('Theme toggle failed');
    await page.reload({ waitUntil: 'networkidle' });
    if (await page.locator('html').getAttribute('data-theme') !== changedTheme) throw Error('Theme preference did not persist');
    await page.locator('.theme-toggle').click();
    if (!(await page.getByRole('heading', { name: "Hi, I'm William." }).isVisible())) throw Error('Missing introduction');
    const entry = page.locator('details').filter({ hasText: 'NVIDIA / tilus' });
    if (await entry.locator('.details-content').isVisible()) throw Error('Details initially open');
    await entry.locator('summary').click();
    if (!(await entry.locator('.details-content').isVisible())) throw Error('Details did not open');
    await entry.locator('summary').click();
    if (await entry.locator('.details-content').isVisible()) throw Error('Details did not close');
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw Error('Horizontal overflow');
    for (const image of await page.locator('.brand img').all()) {
      if (!(await image.evaluate(img => img.complete && img.naturalWidth > 0))) throw Error('Logo failed to load');
    }
    await page.screenshot({ path: `output/portfolio-${width}.png`, fullPage: true });
    await page.close();
  }
  const page = await browser.newPage();
  for (const path of ['/blog/2026/training-jepa-world-models/', '/blog/2026/reverse-engineer-asic/']) {
    const response = await page.goto(`http://127.0.0.1:4010${path}`);
    if (!response.ok()) throw Error(`Article failed: ${path}`);
  }
  console.log('Portfolio smoke checks passed at desktop and mobile widths.');
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
