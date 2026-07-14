import { readonly, ref } from 'vue';

const isRouteLoadingState = ref(false);
const routeLoadErrorState = ref(false);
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
  router.beforeEach((to) => {
    latestNavigationSequence += 1;
    navigationSequences.set(to, latestNavigationSequence);
    routeLoadErrorState.value = false;
    isRouteLoadingState.value = true;
  });

  router.afterEach((to, from, failure) => {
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
      routeLoadErrorState.value = true;
    }
  });
}
