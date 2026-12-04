import assert from 'node:assert/strict';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { preview } from 'vite';

const modulePath = process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href
  : 'playwright';
const { chromium } = await import(modulePath);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const server = await preview({ root, preview: { host: '127.0.0.1', port: 0 } });
const base = `http://127.0.0.1:${server.httpServer.address().port}`;
const aboutChunk = /\/assets\/js\/About-[^/]+\.js$/;
let browser;
let checks = 0;

async function assertPage(page, path, title) {
  await page.waitForURL(`${base}${path}`);
  await page.waitForFunction(expected => document.title === expected, title);
  await page.locator('#main-content h1').waitFor();
  assert.equal(await page.locator('[role="alert"], [role="progressbar"]').count(), 0);
}

try {
  browser = await chromium.launch();
  // 网络恢复后必须打开原目标，并保留深链接的 query 和 hash。
  for (const initial of ['/', '/About?from=retry#main-content']) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.route(aboutChunk, route => route.abort('failed'));
    await page.goto(`${base}${initial}`);
    if (initial === '/') await page.locator('#header-nav a[href="/About"]').click();
    await page.locator('[role="alert"]').waitFor();
    await page.unroute(aboutChunk);
    await page.getByRole('button', { name: '刷新重试' }).click();
    await assertPage(page, initial === '/' ? '/About' : initial, '关于我们 - RELAY-CN');
    await context.close();
    checks++;
  }

  // 使用真实 history.forward，模拟旧请求在新的成功导航之后失败。
  for (const destination of ['/FriendlyLinks', '/']) {
    const context = await browser.newContext();
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base);
    await page.locator('#header-nav a[href="/About"]').click();
    await page.waitForURL(`${base}/About`);
    await page.goBack();
    await page.reload();
    let release;
    const blocked = page.waitForRequest(aboutChunk);
    const gate = new Promise(resolve => { release = resolve; });
    await page.route(aboutChunk, async route => {
      await gate;
      await route.abort('failed');
    });
    await page.evaluate(() => history.forward());
    await blocked;
    await page.locator('[role="progressbar"]').waitFor();
    await page.locator(`#header-nav a[href="${destination}"]`).click();
    release();
    await page.waitForLoadState('networkidle');
    await assertPage(page, destination,
      destination === '/' ? 'RELAY-CN' : '合作资源 - RELAY-CN');
    assert.deepEqual(errors, [], 'An obsolete navigation surfaced an uncaught error');
    await page.locator('#header-nav a[href="/Projects"]').click();
    await page.waitForURL(`${base}/Projects`);
    await page.goBack();
    await assertPage(page, destination,
      destination === '/' ? 'RELAY-CN' : '合作资源 - RELAY-CN');
    await context.close();
    checks++;
  }

  // 两个请求都失败时，也必须回到最后成功的页面，并重试最新的目标。
  for (const navigation of ['link', 'history']) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(base);
    await page.locator('#header-nav a[href="/About"]').click();
    await page.waitForURL(`${base}/About`);
    if (navigation === 'history') {
      await page.locator('#header-nav a[href="/FriendlyLinks"]').click();
      await page.waitForURL(`${base}/FriendlyLinks`);
      await page.goBack();
    }
    await page.goBack();
    await page.reload();
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    const blocked = page.waitForRequest(aboutChunk);
    await page.route(aboutChunk, async route => { await gate; await route.abort('failed'); });
    const linksChunk = /\/assets\/js\/FriendlyLinks-[^/]+\.js$/;
    await page.route(linksChunk, route => route.abort('failed'));
    await page.evaluate(() => history.forward());
    await blocked;
    if (navigation === 'history') {
      await page.evaluate(() => history.forward());
    } else {
      await page.locator('#header-nav a[href="/FriendlyLinks"]').click();
    }
    await page.locator('[role="alert"]').waitFor();
    release();
    await page.waitForLoadState('networkidle');
    assert.equal(page.url(), `${base}/`, 'Failed new navigation retained an obsolete pop URL');
    assert.equal(await page.title(), 'RELAY-CN');
    assert.equal(await page.locator('[role="progressbar"]').count(), 0);
    await page.unroute(linksChunk);
    await page.getByRole('button', { name: '刷新重试' }).click();
    await assertPage(page, '/FriendlyLinks', '合作资源 - RELAY-CN');
    await context.close();
    checks++;
  }

  // 使用生产 Router 与真实 Web History，断言失败恢复保留成功页的自定义 state。
  {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(base);
    await page.locator('#main-content h1').waitFor();
    const failedPosition = await page.evaluate(async () => {
      const router = document.querySelector('#app').__vue_app__.config.globalProperties.$router;
      await router.push({ path: '/About', state: { marker: 'failed-entry', failedOnly: true } });
      const position = history.state.position;
      await router.push({
        path: '/', query: { q: 'kept' }, hash: '#main-content',
        state: { marker: 'last-success', successOnly: true },
      });
      // 模拟返回时组件资源失效，保留生产路由的全部守卫。
      router.getRoutes().find(route => route.path === '/About').components.default =
        () => Promise.reject(new Error('History fixture chunk unavailable'));
      history.back();
      return position;
    });
    await page.locator('[role="alert"]').waitFor();
    await page.waitForURL(`${base}/?q=kept#main-content`);
    assert.equal(await page.evaluate(() => history.state.marker), 'last-success');
    assert.deepEqual(await page.evaluate(() => ({
      back: history.state.back, current: history.state.current, forward: history.state.forward,
      position: history.state.position, successOnly: history.state.successOnly,
      hasFailedState: Object.hasOwn(history.state, 'failedOnly'),
    })), {
      back: '/', current: '/?q=kept#main-content', forward: '/?q=kept#main-content',
      position: failedPosition, successOnly: true, hasFailedState: false,
    });
    assert.equal(await page.locator('[role="progressbar"]').count(), 0);
    await page.evaluate(async () => {
      const router = document.querySelector('#app').__vue_app__.config.globalProperties.$router;
      await router.push('/Projects');
      router.back();
    });
    await assertPage(page, '/?q=kept#main-content', 'RELAY-CN');
    assert.equal(await page.evaluate(() => history.state.marker), 'last-success');
    assert.equal(await page.evaluate(() => Object.hasOwn(history.state, 'failedOnly')), false);
    await context.close();
    checks++;
  }

  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(`${base}/about/`);
  const menu = page.locator('button[aria-controls="header-nav"]');
  await menu.click();
  await page.locator('#header-nav a[href="/About"]').focus();
  await page.keyboard.press('Enter');
  await page.locator('button[aria-controls="header-nav"]:focus').waitFor();
  await page.goto(`${base}/tos/`);
  await menu.click();
  assert.equal(await page.locator('button[aria-controls="header-nav-dropdown-0"]').getAttribute('aria-current'), 'true');
  await context.close();
  checks++;
  console.log(`Navigation smoke passed: ${checks} groups (retry, history races, route identity)`);
} finally {
  await browser?.close();
  await server.close();
}
