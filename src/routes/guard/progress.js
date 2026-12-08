import { readonly, ref } from 'vue';
import { isNavigationFailure, loadRouteLocation, NavigationFailureType } from 'vue-router';

const isRouteLoadingState = ref(false);
const routeLoadErrorState = ref(null);

/**
 * 最新导航是否仍在加载；只读共享状态，旧导航结束不会清除新导航的进度。
 * @type {import("vue").DeepReadonly<import("vue").Ref<boolean>>}
 */
export const isRouteLoading = readonly(isRouteLoadingState);
/**
 * 最近一次加载失败的目标 href；开始新导航时清空，可用于展示重试入口。
 * @type {import("vue").DeepReadonly<import("vue").Ref<string|null>>}
 */
export const routeLoadError = readonly(routeLoadErrorState);

const focusMainContent = (router, to) => {
  window.requestAnimationFrame(() => {
    if (router.currentRoute.value === to) {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
  });
};

/**
 * 在 Router 安装到应用前，为现有静态路由安装加载进度、失败恢复和切页焦点。
 * 每个 Router 只调用一次：会包装 push/replace、修改路由 beforeEnter 并注册历史监听。
 * 组件加载失败时恢复上一成功页面；首屏没有可恢复页面时交由 Router 的错误机制处理。
 * 成功的非首屏导航且目标无 hash 时聚焦 main-content；过时导航不得改写当前进度或错误。
 *
 * @param {import('vue-router').Router} router 已配置静态路由、尚未开始首屏导航的 Router。
 * @returns {void} 监听随 Router 使用，不提供独立卸载句柄。
 */
export function createProgressGuard(router) {
  const navigationSequences = new WeakMap();
  const loadingErrors = new WeakMap();
  let latestNavigationSequence = 0;
  let lastSuccessfulState;
  // push/replace 到 beforeEach 之间也有异步窗口，发起请求时就让旧加载失效。
  const beginNavigation = () => {
    latestNavigationSequence += 1;
    isRouteLoadingState.value = true;
    routeLoadErrorState.value = null;
  };
  for (const method of ['push', 'replace']) {
    const navigate = router[method];
    router[method] = (...args) => {
      beginNavigation();
      const sequence = latestNavigationSequence;
      return navigate(...args).finally(() => {
        if (sequence === latestNavigationSequence) isRouteLoadingState.value = false;
      }).then((failure) => {
        if (sequence === latestNavigationSequence
          && isNavigationFailure(failure, NavigationFailureType.duplicated)) {
          if (router.options.history.location !== router.currentRoute.value.fullPath) {
            // pop 已移动地址时，重复导航需同步 URL；过时请求不能改写新导航的历史。
            const history = router.options.history;
            const { back, forward, position } = history.state;
            const restored = {
              ...lastSuccessfulState,
              back,
              current: router.currentRoute.value.fullPath,
              forward,
              position,
              replaced: true,
            };
            // Web History 的 replace 会合并旧字段，先移除失败条目独有的业务状态。
            window.history?.replaceState(restored, '');
            history.replace(router.currentRoute.value.fullPath, restored);
          }
        }
        return failure;
      });
    };
  }
  router.options.history.listen(beginNavigation);

  router.beforeEach(async (to) => {
    // 首次挂载由 Router 内部发起；后续加载状态只在请求入口开启，旧守卫不得重启。
    if (latestNavigationSequence === 0) beginNavigation();
    navigationSequences.set(to, latestNavigationSequence);
    try {
      // 在 Router 的取消检查之前加载组件，避免旧 popstate 失败回滚新页面的 URL。
      await loadRouteLocation(to);
    } catch (error) {
      // 旧 beforeEach 可能已排队；先交给 Router 做取消检查，不能在这里恢复或抛错。
      loadingErrors.set(to, error);
    }
  });

  const recoverLoadingError = async (to, from) => {
    if (!loadingErrors.has(to) || navigationSequences.get(to) !== latestNavigationSequence) return;
    const error = loadingErrors.get(to);
    loadingErrors.delete(to);
    if (!from.matched.length) throw error;
    // 同步发起恢复使旧请求按 Router 原生逻辑取消，避免排队的重定向抢占新请求。
    const recovery = router.replace({ path: from.path, query: from.query, hash: from.hash });
    routeLoadErrorState.value = router.resolve(to.fullPath).href;
    await recovery;
  };
  // 静态路由的 beforeEnter 位于取消检查之后、Router 自身加载组件之前。
  for (const record of router.getRoutes()) {
    record.beforeEnter = [recoverLoadingError, ...[].concat(record.beforeEnter ?? [])];
  }

  router.afterEach((to, from, failure) => {
    if (!failure) {
      lastSuccessfulState = { ...router.options.history.state };
    }
    // 旧导航结束时不能清除仍在进行的新导航状态。
    if (navigationSequences.get(to) === latestNavigationSequence
      && !isNavigationFailure(failure, NavigationFailureType.cancelled)) {
      isRouteLoadingState.value = false;
    }
    const isInitialNavigation = from.matched.length === 0;
    if (!failure && !isInitialNavigation && !to.hash) {
      focusMainContent(router, to);
    }
  });

  router.onError((_error, to) => {
    if (navigationSequences.get(to) === latestNavigationSequence) {
      isRouteLoadingState.value = false;
      routeLoadErrorState.value = router.resolve(to.fullPath).href;
    }
  });
}
