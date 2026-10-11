<template>
  <nav
    ref="navbarElement"
    :class="[
      isCompact ? 'navbar-shell--compact h-[54px]' : 'h-[68px]',
      'navbar-shell fixed inset-x-0 top-0 z-[1030] border-b border-slate-900/10 bg-[rgba(244,248,251,0.9)] shadow-[0_10px_28px_rgba(17,19,25,0.05)] backdrop-blur-[22px] backdrop-saturate-125 transition-[height,background,box-shadow] duration-200'
    ]"
    @keydown.esc.stop="handleEscape"
  >
    <div class="page-container relative flex h-full items-center justify-between gap-3">
      <router-link class="inline-flex items-center text-[var(--portal-ink)]" to="/" @click="handleInternalNavigation('/')">
        <span>
          <strong :class="isCompact ? 'text-[14px]' : 'text-[16px]'">RELAY-CN</strong>
          <small
            :class="[
              'mt-0.5 block text-[11px] leading-none text-[var(--portal-muted)]',
              isCompact ? 'hidden' : 'block'
            ]"
          >
            {{ t('nav.brandSubtitle') }}
          </small>
        </span>
      </router-link>

      <button
        ref="menuButton"
        class="inline-flex h-11 w-11 appearance-none cursor-pointer items-center justify-center rounded-lg border border-slate-900/10 bg-transparent p-0 text-[var(--portal-ink)] transition hover:border-[var(--portal-blue)] hover:text-[var(--portal-blue)] lg:hidden"
        type="button"
        aria-controls="header-nav"
        :aria-expanded="isMenuOpen.toString()"
        :aria-label="isMenuOpen ? t('nav.collapse') : t('nav.expand')"
        @click="toggleMenu"
      >
        <span class="flex flex-col gap-1.5" aria-hidden="true">
          <span class="block h-0.5 w-5 rounded-full bg-current"></span>
          <span class="block h-0.5 w-5 rounded-full bg-current"></span>
          <span class="block h-0.5 w-5 rounded-full bg-current"></span>
        </span>
      </button>

      <div
        id="header-nav"
        :class="[
          isMenuOpen ? 'flex translate-y-0 opacity-100' : 'hidden lg:flex lg:translate-y-0 lg:opacity-100',
          'absolute left-0 right-0 top-full !mt-3 flex-col gap-1 rounded-lg border !border-slate-900/10 bg-[rgba(244,248,251,0.96)] !p-3 shadow-[0_18px_44px_rgba(17,19,25,0.14)] backdrop-blur-[22px] backdrop-saturate-125 transition duration-200 lg:static lg:!mt-0 lg:flex-1 lg:flex-row lg:items-center lg:justify-end lg:!border-0 lg:bg-transparent lg:!p-0 lg:shadow-none lg:backdrop-blur-0'
        ]"
      >
        <ul class="m-0 flex list-none w-full flex-col gap-1 p-0 lg:w-auto lg:flex-row lg:items-center lg:justify-end lg:gap-1">
          <li v-for="value in navbarData" :key="value.label">
            <router-link
              :to="value.url"
              class="block w-full min-h-11 rounded-lg px-3 py-2 text-[13px] font-semibold leading-5 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)] lg:w-auto lg:min-h-0 lg:rounded-none lg:px-[11px] lg:py-1"
              active-class="!text-[var(--portal-blue)]"
              exact-active-class="!text-[var(--portal-blue)]"
              @click="handleInternalNavigation(value.url)"
            >
              {{ t(value.label) }}
            </router-link>
          </li>
          <li v-for="value in externalLinks" :key="value.label">
            <a
              :href="value.url"
              class="block w-full min-h-11 rounded-lg px-3 py-2 text-[13px] font-semibold leading-5 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)] lg:w-auto lg:min-h-0 lg:rounded-none lg:px-[11px] lg:py-1"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="externalLinkLabel(value.label)"
              @click="closeMenu"
            >
              {{ t(value.label) }}
            </a>
          </li>
          <li v-for="(value, index) in navbarDatas" :key="value.label" class="relative">
            <button
              :ref="(element) => { if (element) dropdownButtons[index] = element; }"
              :class="[
                'flex w-full min-h-11 appearance-none cursor-pointer items-center justify-between rounded-lg border-0 bg-transparent px-3 py-2 text-left text-[13px] font-semibold leading-5 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)] lg:w-auto lg:min-h-0 lg:rounded-none lg:px-[11px] lg:py-1',
                isDropdownRouteActive(value) ? '!text-[var(--portal-blue)]' : ''
              ]"
              type="button"
              :aria-controls="`header-nav-dropdown-${index}`"
              :aria-expanded="(openDropdown === index).toString()"
              :aria-current="isDropdownRouteActive(value) ? 'true' : undefined"
              aria-haspopup="true"
              @click="toggleDropdown(index)"
            >
              <span>{{ t(value.label) }}</span>
              <span class="ml-2 text-[10px] leading-none transition-transform" :class="openDropdown === index ? 'rotate-180' : ''" aria-hidden="true">▾</span>
            </button>
            <ul
              :id="`header-nav-dropdown-${index}`"
              v-show="openDropdown === index"
              class="m-0 mt-1 flex list-none flex-col gap-1 rounded-lg border border-slate-900/10 bg-white/95 p-1 shadow-[0_18px_44px_rgba(17,19,25,0.14)] lg:absolute lg:left-0 lg:top-full lg:mt-2 lg:min-w-44"
            >
              <li v-for="valueC in value.children" :key="valueC.label">
                <router-link
                  :to="valueC.url"
                  class="block min-h-11 rounded-md px-3 py-2 text-[13px] font-medium leading-5 text-[var(--portal-ink-soft)] transition hover:bg-[rgba(31,111,235,0.08)] hover:text-[var(--portal-blue)] lg:min-h-0"
                  active-class="!text-[var(--portal-blue)]"
                  exact-active-class="!text-[var(--portal-blue)]"
                  @click="handleInternalNavigation(valueC.url)"
                >
                  {{ t(valueC.label) }}
                </router-link>
              </li>
              <li v-for="valueC in value.externalChildren" :key="valueC.label">
                <a
                  :href="valueC.url"
                  class="block min-h-11 rounded-md px-3 py-2 text-[13px] font-medium leading-5 text-[var(--portal-ink-soft)] transition hover:bg-[rgba(31,111,235,0.08)] hover:text-[var(--portal-blue)] lg:min-h-0"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="externalLinkLabel(valueC.label)"
                  @click="closeMenu"
                >
                  {{ t(valueC.label) }}
                </a>
              </li>
            </ul>
          </li>
          <li>
            <button
              class="block w-full min-h-11 appearance-none cursor-pointer rounded-lg border-0 bg-transparent px-3 py-2 text-left text-[13px] font-semibold leading-5 text-[var(--portal-muted)] transition hover:text-[var(--portal-blue)] lg:w-auto lg:min-h-0 lg:rounded-none lg:px-[11px] lg:py-1 lg:text-center"
              type="button"
              :aria-label="t('nav.language')"
              @click="handleLanguageToggle"
            >
              {{ locale === 'zh' ? 'EN' : '中文' }}
            </button>
          </li>
          <li>
            <a
              class="inline-flex w-full min-h-11 items-center justify-between rounded-lg px-3 py-2 text-[13px] font-extrabold leading-5 text-[var(--portal-blue)] transition hover:text-[var(--portal-blue)] lg:w-auto lg:min-h-0 lg:rounded-none lg:px-[11px] lg:py-1"
              :href="serviceLinks.console"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="externalLinkLabel('nav.console')"
              @click="closeMenu"
            >
              {{ t('nav.console') }}
              <span aria-hidden="true">→</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { serviceLinks } from '../../data/serviceLinks';
import { useI18n } from '../../i18n';

const isCompact = ref(false);
const isMenuOpen = ref(false);
const openDropdown = ref(null);
const navbarElement = ref(null);
const menuButton = ref(null);
const dropdownButtons = ref([]);
const route = useRoute();
const { locale, t, toggleLocale } = useI18n();

const navbarData = [
  { url: '/', label: 'nav.home' },
  { url: '/About', label: 'nav.about' },
  { url: '/FriendlyLinks', label: 'nav.links' },
  { url: '/Sponsorship', label: 'nav.sponsorship' },
];

const externalLinks = [
  { url: serviceLinks.maps, label: 'nav.maps' },
  { url: serviceLinks.github, label: 'nav.projects' },
];

const navbarDatas = [
  {
    label: 'nav.resources',
    children: [
      { url: '/Tos', label: 'nav.tos' },
    ],
    externalChildren: [
      { url: serviceLinks.docs, label: 'nav.docs' },
    ],
  },
];

const isDropdownRouteActive = (menu) => (
  menu.children.some((child) => child.url === route.path)
);

const externalLinkLabel = (labelKey) => `${t(labelKey)}${t('common.labelSeparator')}${t('common.newWindowLabel')}`;

const updateNavbarCompact = () => {
  isCompact.value = window.scrollY > 24;
};

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
  openDropdown.value = null;
};

const closeMenu = ({ restoreFocus = false } = {}) => {
  const openDropdownIndex = openDropdown.value;
  const menuWasOpen = isMenuOpen.value;
  isMenuOpen.value = false;
  openDropdown.value = null;

  if (!restoreFocus) {
    return;
  }

  nextTick(() => {
    if (menuWasOpen) {
      menuButton.value?.focus();
      return;
    }
    if (openDropdownIndex !== null) {
      dropdownButtons.value[openDropdownIndex]?.focus();
    }
  });
};

const handleEscape = () => closeMenu({ restoreFocus: true });

const scrollToPageTop = () => {
  const reduceMotion = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
};

const handleInternalNavigation = (targetPath) => {
  const isCurrentPage = route.path === targetPath;
  // 重复导航不会触发成功跳转的焦点转移，需在菜单隐藏后返回可见的触发按钮。
  closeMenu({ restoreFocus: isCurrentPage });

  if (isCurrentPage) {
    scrollToPageTop();
  }
};

const toggleDropdown = (index) => {
  openDropdown.value = openDropdown.value === index ? null : index;
};

const handleDocumentPointerDown = (event) => {
  if (!isMenuOpen.value && openDropdown.value === null) {
    return;
  }

  if (navbarElement.value?.contains(event.target)) {
    return;
  }

  closeMenu();
};

const handleLanguageToggle = () => {
  toggleLocale();
  closeMenu({ restoreFocus: isMenuOpen.value });
};

// 浏览器前进/后退等非点击导航不会经过链接处理器，路由变化时直接收起菜单。
watch(() => route.path, () => closeMenu());

onMounted(() => {
  updateNavbarCompact();
  window.addEventListener('scroll', updateNavbarCompact, { passive: true });
  document.addEventListener('pointerdown', handleDocumentPointerDown);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateNavbarCompact);
  document.removeEventListener('pointerdown', handleDocumentPointerDown);
});
</script>
