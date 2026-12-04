import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { createMemoryHistory, createRouter, isNavigationFailure, NavigationFailureType } from 'vue-router';
import { createProgressGuard, isRouteLoading, routeLoadError } from '../src/routes/guard/progress.js';

const component = { render: () => null };
let frames;
let focusHits;

beforeEach(() => {
  frames = [];
  focusHits = [];
  globalThis.window = { requestAnimationFrame: callback => frames.push(callback) };
  globalThis.document = { getElementById: id => ({ focus: options => focusHits.push({ id, options }) }) };
});

afterEach(() => {
  delete globalThis.window;
  delete globalThis.document;
});

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
  return { promise, resolve, reject };
}

async function setup() {
  const load = deferred();
  const started = deferred();
  const router = createRouter({
    history: createMemoryHistory('/base/'),
    routes: [
      { path: '/', component },
      { path: '/next', component },
      { path: '/slow', component: () => { started.resolve(); return load.promise; } },
    ],
  });
  createProgressGuard(router);
  await router.push('/?q=kept#saved');
  return { router, load, started };
}

for (const method of ['push', 'replace']) {
  test(`旧加载刚失败时发起的 ${method} 导航仍然成功`, async () => {
    for (let delay = 0; delay < 25; delay++) {
      const { router, load, started } = await setup();
      const old = router.push('/slow');
      await started.promise;
      assert.equal(isRouteLoading.value, true);
      load.reject(new Error('chunk unavailable'));
      // 覆盖加载拒绝、恢复请求和 afterEach 之间的各个微任务交错。
      for (let tick = 0; tick < delay; tick++) await Promise.resolve();
      const next = router[method]('/next#anchor');
      const [oldResult, nextResult] = await Promise.all([old, next]);
      assert(isNavigationFailure(oldResult, NavigationFailureType.cancelled));
      assert.equal(nextResult, undefined);
      assert.equal(router.currentRoute.value.fullPath, '/next#anchor');
      assert.equal(router.options.history.location, '/next#anchor');
      assert.equal(isRouteLoading.value, false);
      assert.equal(routeLoadError.value, null);
    }
  });
}

test('旧加载失败不会清除正在加载的新导航状态', async () => {
  const { router, load, started } = await setup();
  const nextLoad = deferred();
  const nextStarted = deferred();
  router.addRoute({ path: '/pending', component: () => { nextStarted.resolve(); return nextLoad.promise; } });
  const old = router.push('/slow');
  await started.promise;
  const next = router.push('/pending');
  await nextStarted.promise;
  load.reject(new Error('obsolete failure'));
  assert(isNavigationFailure(await old, NavigationFailureType.cancelled));
  assert.equal(isRouteLoading.value, true);
  assert.equal(routeLoadError.value, null);
  nextLoad.resolve(component);
  await next;
  assert.equal(router.currentRoute.value.path, '/pending');
  assert.equal(isRouteLoading.value, false);
});

test('当前加载失败保留成功页及含 base、query、hash 的重试地址', async () => {
  const { router, load, started } = await setup();
  const pending = router.push('/slow?q=retry#target');
  await started.promise;
  load.reject(new Error('chunk unavailable'));
  await pending;
  assert.equal(router.currentRoute.value.fullPath, '/?q=kept#saved');
  assert.equal(router.options.history.location, '/?q=kept#saved');
  assert.equal(routeLoadError.value, '/base/slow?q=retry#target');
  assert.equal(isRouteLoading.value, false);
  await router.push('/next');
  assert.equal(routeLoadError.value, null);
});

test('初次加载失败向调用方报告错误并停止进度', async () => {
  const error = new Error('initial chunk unavailable');
  const router = createRouter({ history: createMemoryHistory('/base/'), routes: [
    { path: '/slow', component: () => Promise.reject(error) },
  ] });
  createProgressGuard(router);
  await assert.rejects(router.push('/slow?q=retry#target'), error);
  assert.equal(isRouteLoading.value, false);
  assert.equal(routeLoadError.value, '/base/slow?q=retry#target');
});

test('重复导航取消旧加载且不显示过时错误', async () => {
  const { router, load, started } = await setup();
  const old = router.push('/slow');
  await started.promise;
  await router.push('/?q=kept#saved');
  load.reject(new Error('obsolete failure'));
  assert(isNavigationFailure(await old, NavigationFailureType.cancelled));
  assert.equal(routeLoadError.value, null);
  assert.equal(isRouteLoading.value, false);
});

test('聚焦主内容仅属于当前成功的非锚点导航', async () => {
  const { router } = await setup();
  assert.equal(frames.length, 0);
  await router.push('/next');
  frames.splice(0).forEach(callback => callback());
  assert.deepEqual(focusHits, [{ id: 'main-content', options: { preventScroll: true } }]);
  focusHits.length = 0;
  await router.push('/');
  await router.push('/next#anchor');
  frames.splice(0).forEach(callback => callback());
  assert.deepEqual(focusHits, []);
});

test('新导航被离开守卫阻止时也结束旧进度', async () => {
  const { router, load, started } = await setup();
  const old = router.push('/slow');
  await started.promise;
  router.currentRoute.value.matched[0].leaveGuards.add(() => false);
  assert(isNavigationFailure(await router.push('/next'), NavigationFailureType.aborted));
  load.reject(new Error('obsolete failure'));
  assert(isNavigationFailure(await old, NavigationFailureType.cancelled));
  assert.equal(isRouteLoading.value, false);
  assert.equal(routeLoadError.value, null);
});

test('旧守卫尚未执行时发起的重复导航不会显示旧错误', async () => {
  for (let delay = 0; delay < 15; delay++) {
    const { router, load } = await setup();
    const old = router.push('/slow');
    for (let tick = 0; tick < delay; tick++) await Promise.resolve();
    await router.push('/?q=kept#saved');
    for (let tick = 0; tick < 15; tick++) await Promise.resolve();
    assert.equal(routeLoadError.value, null);
    assert.equal(isRouteLoading.value, false);
    load.promise.catch(() => {});
    load.reject(new Error('obsolete'));
    await old;
    assert.equal(routeLoadError.value, null);
    assert.equal(isRouteLoading.value, false);
  }
});

test('旧守卫排队期间的新导航可以等待自己的离开守卫', async () => {
  for (let delay = 0; delay < 15; delay++) {
    const { router, load } = await setup();
    const leave = deferred();
    router.currentRoute.value.matched[0].leaveGuards.add(to => to.path === '/next' ? leave.promise : undefined);
    load.promise.catch(() => {});
    load.reject(new Error('obsolete'));
    const old = router.push('/slow');
    for (let tick = 0; tick < delay; tick++) await Promise.resolve();
    const next = router.push('/next');
    await old;
    leave.resolve();
    assert.equal(await next, undefined);
    assert.equal(router.currentRoute.value.path, '/next');
    assert.equal(routeLoadError.value, null);
    assert.equal(isRouteLoading.value, false);
  }
});
