// 滚动入场动效：元素进入视口后淡入 + 上移一次。
//
// 设计约束：
// 1. 只在支持 IntersectionObserver 且用户未要求「减少动态」时启用；其余情况元素保持
//    静态显示，不会出现内容被永久隐藏的问题。
// 2. 首屏已经可见的元素直接播放，避免多一次隐藏/显示切换造成的闪烁。
// 3. 动画结束后清除类名，避免残留的 animation-fill-mode 覆盖元素自身的 hover 变换。

const PENDING_CLASS = 'reveal-pending';
const PLAYING_CLASS = 'reveal-in';
const ANIMATION_MS = 620;
const VIEWPORT_RATIO = 0.92;

let observer = null;
const activeElements = new Map();
const motionQuery = typeof window !== 'undefined'
  ? window.matchMedia('(prefers-reduced-motion: reduce)')
  : null;

const handleMotionChange = () => {
  if (motionQuery.matches) {
    [...activeElements.keys()].forEach(finish);
  }
};

const normalizeDelay = (value) => {
  const raw = value && typeof value === 'object' ? value.delay : value;
  const delay = Number(raw);
  return Number.isFinite(delay) && delay > 0 ? Math.round(delay) : 0;
};

const finish = (element) => {
  const state = activeElements.get(element);
  if (state) {
    window.clearTimeout(state.timer);
    element.removeEventListener('focusin', state.onFocus);
    element.removeEventListener('animationend', state.onEnd);
    observer?.unobserve(element);
    activeElements.delete(element);
    if (!activeElements.size) {
      motionQuery?.removeEventListener('change', handleMotionChange);
    }
  }
  element.classList.remove(PENDING_CLASS, PLAYING_CLASS);
  element.style.removeProperty('--reveal-delay');
  element.removeAttribute('data-reveal-delay');
};

const play = (element) => {
  // 只播放一次：开始播放时就移除 pending，重复回调会被这里挡掉。
  if (!element.classList.contains(PENDING_CLASS)) {
    return;
  }

  observer?.unobserve(element);

  const delay = Number(element.dataset.revealDelay || 0);
  element.classList.remove(PENDING_CLASS);
  element.classList.add(PLAYING_CLASS);

  // 兜底：动画被取消或元素被移出视口时，也要回到静态状态。
  activeElements.get(element).timer = window.setTimeout(
    () => finish(element), delay + ANIMATION_MS + 120,
  );
};

const getObserver = () => {
  if (observer) {
    return observer;
  }
  if (typeof window === 'undefined' || typeof window.IntersectionObserver !== 'function') {
    return null;
  }

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        play(entry.target);
      }
    });
  // 不能用负的底部 rootMargin：贴在页面最底部的元素（如底栏信息条）永远进不了
  // 收缩后的可视区，会一直停在 pending 状态。
  }, { rootMargin: '0px', threshold: 0.05 });

  return observer;
};

const isInInitialViewport = (element) => {
  const rect = element.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight * VIEWPORT_RATIO;
};

export default {
  mounted(element, binding) {
    if (motionQuery?.matches) {
      return;
    }

    const io = getObserver();
    if (!io) {
      return;
    }

    // 键盘滚动到链接时同步显示，焦点轮廓不必等待入场动画。
    const state = {
      timer: null,
      onFocus: () => finish(element),
      onEnd: (event) => {
        if (event.target === element && event.animationName === 'revealRise') {
          finish(element);
        }
      },
    };
    if (!activeElements.size) {
      motionQuery?.addEventListener('change', handleMotionChange);
    }
    activeElements.set(element, state);
    element.addEventListener('focusin', state.onFocus);
    element.addEventListener('animationend', state.onEnd);

    const delay = normalizeDelay(binding.value);
    if (delay) {
      element.dataset.revealDelay = String(delay);
      element.style.setProperty('--reveal-delay', `${delay}ms`);
    }

    element.classList.add(PENDING_CLASS);

    if (isInInitialViewport(element)) {
      play(element);
      return;
    }

    io.observe(element);
  },

  unmounted(element) {
    finish(element);
  },
};
