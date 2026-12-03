import { readonly, ref } from 'vue';
import { isNavigationFailure, loadRouteLocation, NavigationFailureType } from 'vue-router';

const isRouteLoadingState = ref(false);
const routeLoadErrorState = ref(null);
const navigationSequences = new WeakMap();
let latestNavigationSequence = 0;

export const isRouteLoading = readonly(isRouteLoadingState);
export const routeLoadError = readonly(routeLoadErrorState);

const focusMainContent = () => {
  window.requestAnimationFrame(() => {
    document.getElementById('main-content')?.focus({ preventScroll: true });
  });
};

export function createProgressGuard(router) {
  const isErrorRecovery = (to) => to.redirectedFrom
    && router.resolve(to.redirectedFrom.fullPath).href === routeLoadErrorState.value;

  router.beforeEach(async (to, from) => {
    latestNavigationSequence += 1;
    navigationSequences.set(to, latestNavigationSequence);
    if (!isErrorRecovery(to)) {
      routeLoadErrorState.value = null;
    }
    isRouteLoadingState.value = true;
    try {
      // 在 Router 的取消检查之前加载组件，避免旧 popstate 失败回滚新页面的 URL。
      await loadRouteLocation(to);
    } catch (error) {
      if (navigationSequences.get(to) === latestNavigationSequence) {
        routeLoadErrorState.value = router.resolve(to.fullPath).href;
        if (from.matched.length) {
          // 失败时由 Router 原生重定向回最后成功页；即使期间发生 pop/push，地址也能一致。
          // redirectedFrom 保留失败目标，让恢复导航完成后仍显示原目标的重试入口。
          return { path: from.path, query: from.query, hash: from.hash, replace: true };
        }
        throw error;
      }
      // 已被新导航取代：继续交给 Router 判定为取消，保留当前页面及其历史位置。
    }
  });

  router.afterEach((to, from, failure) => {
    if (isNavigationFailure(failure, NavigationFailureType.duplicated)) {
      const wasLoading = isRouteLoadingState.value;
      latestNavigationSequence += 1;
      isRouteLoadingState.value = false;
      if (!isErrorRecovery(to)) {
        routeLoadErrorState.value = null;
      }
      if (wasLoading && router.options.history.location !== to.fullPath) {
        // 重复导航不会提交 URL；通过 Router 的 history 适配器同步已移动的地址和历史状态。
        router.options.history.replace(to.fullPath);
      }
    }
    // 旧导航结束时不能清除仍在进行的新导航状态。
    if (navigationSequences.get(to) === latestNavigationSequence) {
      isRouteLoadingState.value = false;
    }
    const isInitialNavigation = from.matched.length === 0;
    if (!failure && !isInitialNavigation && !to.hash) {
      focusMainContent();
    }
  });

  router.onError((_error, to) => {
    if (navigationSequences.get(to) === latestNavigationSequence) {
      isRouteLoadingState.value = false;
      routeLoadErrorState.value = router.resolve(to.fullPath).href;
    }
  });
}
