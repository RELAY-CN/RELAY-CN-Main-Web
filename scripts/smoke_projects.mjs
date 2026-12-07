import assert from 'node:assert/strict';
import { mkdir, stat, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { preview } from 'vite';

// 可复用已安装的 Playwright（含 Python 包内的 JS 驱动），不为验收增加应用依赖。
const playwrightModule = process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href
  : 'playwright';
const { chromium } = await import(playwrightModule);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const output = resolve(root, '.codex-run/projects-smoke');
const repos = ['IronCore', 'BetterGameList', 'TimeTaskQuartz', 'TMX-Web-Edit', 'RustedWarfare-For-libGDX', 'RustedWarfare-Base-Engine', 'RustedWarfare-Framework-Api', 'Devil', 'ASM-Framework'];
const pageTitles = { zh: '公开项目 - RELAY-CN', en: 'Public projects - RELAY-CN' };
const viewports = [
  { width: 375, height: 812 }, { width: 390, height: 844 },
  { width: 768, height: 1024 }, { width: 991, height: 900 },
  { width: 1024, height: 900 }, { width: 1440, height: 1000 },
  { width: 844, height: 390 },
];
await stat(resolve(dist, 'index.html'));
await mkdir(output, { recursive: true });
const server = await preview({ root, preview: { host: '127.0.0.1', port: 0 } });
const base = `http://127.0.0.1:${server.httpServer.address().port}`;
let browser;
const results = [];

async function auditLayout(page) {
  const layout = await page.evaluate(() => ({
    viewport: window.innerWidth,
    width: document.documentElement.scrollWidth,
    text: document.body.innerText,
  }));
  assert(layout.width <= layout.viewport + 1, `Horizontal overflow: ${JSON.stringify(layout)}`);
  assert(!/资助|赞助|sponsor/i.test(layout.text), 'Removed content is visible');
  assert.equal(await page.locator('a[href*="Sponsorship" i]').count(), 0);
}

async function navigate(page, path) {
  await page.evaluate(() => window.scrollTo(0, 0));
  const toggle = page.locator('button[aria-controls="header-nav"]');
  if (await toggle.isVisible()) await toggle.click();
  const link = page.locator(`#header-nav a[href="${path}"]`);
  await link.click();
  await page.waitForURL(`${base}${path}`);
  assert.equal(await link.getAttribute('aria-current'), 'page');
  await page.locator('#main-content:focus').waitFor();
}

async function switchLanguage(page, locale, fromMenu) {
  if (!fromMenu) {
    await page.locator('.footer-lang-button').click();
    await page.getByRole('option', { name: locale === 'zh' ? 'English' : '中文', exact: true }).click();
    return;
  }
  const nav = page.locator('nav');
  await nav.locator('button[aria-controls="header-nav"]').click();
  await nav.locator('button[aria-controls^="header-nav-dropdown"]').click();
  const consoleLink = nav.locator('a[href="https://dash.rw.der.kim"]');
  await consoleLink.scrollIntoViewIfNeeded();
  assert(await consoleLink.evaluate(link => {
    const rect = link.getBoundingClientRect();
    return rect.top >= 0 && rect.bottom <= window.innerHeight;
  }), 'Console link must be reachable in the expanded landscape menu');
  await nav.getByRole('button', { name: locale === 'zh' ? '语言' : 'Language', exact: true }).click();
  await nav.locator('button[aria-controls="header-nav"][aria-expanded="false"]:focus').waitFor();
}

try {
  browser = await chromium.launch();
  for (const viewport of viewports) {
    for (const locale of ['zh', 'en']) {
      const reducedMotion = viewport.width === 375 ? 'reduce' : 'no-preference';
      const nextLocale = locale === 'zh' ? 'en' : 'zh';
      const context = await browser.newContext({
        viewport, reducedMotion,
        // 仅初始化一次，以便刷新真正验证用户刚刚保存的语言。
        storageState: { cookies: [], origins: [{ origin: base, localStorage: [{ name: 'relay-cn-locale', value: locale }] }] },
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('requestfailed', request => errors.push(`${request.url()}: ${request.failure()?.errorText}`));
      page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
      page.on('console', message => { if (['error', 'warning'].includes(message.type())) errors.push(message.text()); });
      await page.goto(`${base}/Projects`, { waitUntil: 'networkidle' });
      await page.locator('.project-link').first().waitFor();
      assert.equal(await page.title(), pageTitles[locale]);
      assert.equal(await page.locator('html').getAttribute('lang'), locale);
      assert.equal(await page.locator('.project-group').count(), 3);
      assert.deepEqual(await page.locator('.project-link').evaluateAll(links => links.map(link => link.href)), repos.map(repo => `https://github.com/RELAY-CN/${repo}`));
      if (locale === 'en') assert(!/[\u4e00-\u9fff]/.test(await page.locator('main').innerText()), 'Untranslated English project content');
      assert((await page.locator('meta[name="description"]').getAttribute('content')).length > 30);
      const previewImage = page.locator('.client-preview img');
      await previewImage.scrollIntoViewIfNeeded();
      await previewImage.evaluate(image => image.decode());
      assert.deepEqual(await previewImage.evaluate(image => [image.naturalWidth, image.naturalHeight]), [1024, 640]);
      assert((await previewImage.getAttribute('alt')).length > 20);
      assert((await page.locator('.client-preview figcaption a').getAttribute('href')).includes('/2749c5875c6eee461bc7693eeaeee0c9cf0dc0f6/'));
      assert((await page.locator('.project-link').evaluateAll(links => links.map(link => link.getBoundingClientRect().height))).every(height => height >= 44));
      await auditLayout(page);
      if (locale === 'zh' && [375, 1440].includes(viewport.width)) {
        for (const item of await page.locator('.project-list li, .footer-main, .footer-meta').all()) {
          await item.scrollIntoViewIfNeeded();
          await page.waitForFunction(node => getComputedStyle(node).opacity === '1', await item.elementHandle());
        }
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        // 单行副标题按行高判定；scrollHeight 还会计入字形越过行框的像素。
        await page.waitForFunction(() => {
          const subtitle = document.querySelector('.brand-subtitle');
          return !subtitle.classList.contains('brand-subtitle--compact')
            && getComputedStyle(subtitle).opacity === '1'
            && subtitle.getBoundingClientRect().height >= parseFloat(getComputedStyle(subtitle).lineHeight)
            && subtitle.getAnimations().length === 0;
        });
        await page.screenshot({ path: resolve(output, `projects-${viewport.width}.png`), fullPage: true });
      }
      await navigate(page, '/');
      await page.locator('.team-entry').click();
      await page.waitForURL(`${base}/About`);
      await page.locator('.team-contacts').waitFor();
      assert.equal(await page.locator('main h1').innerText(), locale === 'zh' ? '关于 RELAY-CN 团队' : 'About the RELAY-CN team');
      assert.equal(await page.locator('.team-contacts a[href="mailto:dr@der.kim"]').count(), 1);
      const columns = await page.locator('.about-principles').evaluate(node => getComputedStyle(node).gridTemplateColumns.split(' ').length);
      assert.equal(columns, viewport.width < 992 ? 1 : 3);
      await auditLayout(page);
      await page.locator('.team-link').click();
      await page.waitForURL(`${base}/Projects`);
      await navigate(page, '/');
      await page.locator('.resource-link[href="/Projects"]').click();
      await page.waitForURL(`${base}/Projects`);
      await switchLanguage(page, locale, viewport.width > viewport.height && viewport.width < 1024);
      assert.equal(await page.locator('html').getAttribute('lang'), nextLocale);
      await page.reload({ waitUntil: 'networkidle' });
      assert.equal(await page.locator('html').getAttribute('lang'), nextLocale);
      assert.equal(await page.title(), pageTitles[nextLocale]);
      assert.equal(await page.locator('.project-link').count(), repos.length);
      const description = await page.locator('.project-link p').first().innerText();
      assert.equal(/[\u4e00-\u9fff]/.test(description), locale === 'en');
      await page.goto(`${base}/Sponsorship`, { waitUntil: 'networkidle' });
      assert.equal(await page.locator('nav').count(), 0);
      assert.equal(await page.locator('h1').innerText(), '404');
      assert.equal(await page.locator('.not-found-title').innerText(), nextLocale === 'zh' ? '没有找到这个页面' : 'This page cannot be found.');
      await auditLayout(page);
      await context.close();
      assert.deepEqual(errors, [], `Browser errors at ${viewport.width}/${locale}`);
      results.push({ viewport, locale, reducedMotion, projects: repos.length, savedLocale: nextLocale, removedRoute: '404' });
    }
  }
  await writeFile(resolve(output, 'summary.json'), JSON.stringify(results, null, 2));
  console.log(`Projects smoke passed: ${results.length} viewport/language cases`);
} finally {
  await browser?.close();
  await server.close();
}
