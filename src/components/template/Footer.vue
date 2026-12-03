<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import IconSymbol from '../IconSymbol.vue';
import { serviceLinks } from '../../data/serviceLinks';
import { useI18n } from '../../i18n';

const { locale, setLocale, t } = useI18n();

const externalLinkLabel = (labelKey) => `${t(labelKey)}${t('common.labelSeparator')}${t('common.newWindowLabel')}`;

// 语言切换：镂空按钮 + 向上弹出的列表（底栏在页面最底部，所以往上开）
const isLangMenuOpen = ref(false);
const langWrap = ref(null);
const langButton = ref(null);

const toggleLangMenu = () => {
  isLangMenuOpen.value = !isLangMenuOpen.value;
  if (isLangMenuOpen.value) {
    focusSelectedOption();
  }
};

const focusSelectedOption = () => nextTick(() => {
  langWrap.value?.querySelector('[aria-selected="true"]')?.focus();
});

const closeLangMenu = () => {
  isLangMenuOpen.value = false;
};

const selectLocale = (nextLocale) => {
  setLocale(nextLocale);
  closeLangMenu();
  langButton.value?.focus();
};

const handleDocumentPointerDown = (event) => {
  if (!isLangMenuOpen.value) {
    return;
  }
  if (langWrap.value?.contains(event.target)) {
    return;
  }
  closeLangMenu();
};

const handleKeydown = (event) => {
  if (event.key === 'Tab' && isLangMenuOpen.value) {
    // 选项由方向键切换，Tab 从触发按钮继续前进或后退，不随选中语言改变顺序。
    closeLangMenu();
    langButton.value?.focus();
    return;
  }
  if (event.key === 'Escape' && isLangMenuOpen.value) {
    event.preventDefault();
    event.stopPropagation();
    closeLangMenu();
    langButton.value?.focus();
    return;
  }
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
    return;
  }
  event.preventDefault();
  if (!isLangMenuOpen.value) {
    isLangMenuOpen.value = true;
    focusSelectedOption();
    return;
  }
  const options = [...langWrap.value.querySelectorAll('[role="option"]')];
  const current = options.indexOf(document.activeElement);
  const destinations = {
    Home: 0, End: options.length - 1,
    ArrowDown: (current + 1) % options.length,
    ArrowUp: (current - 1 + options.length) % options.length,
  };
  options[destinations[event.key]].focus();
};

const handleFocusOut = (event) => {
  if (!langWrap.value?.contains(event.relatedTarget)) {
    closeLangMenu();
  }
};

onMounted(() => {
  document.addEventListener('pointerdown', handleDocumentPointerDown);
});

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handleDocumentPointerDown);
});
</script>

<template>
  <footer id="footer" class="site-footer">
    <div class="page-container footer-main">
      <div class="footer-brand" v-reveal>
        <h2 class="footer-brand-name">RELAY-CN</h2>
        <p class="footer-brand-desc">{{ t('footer.desc') }}</p>
      </div>

      <div class="footer-links" v-reveal="{ delay: 60 }">
        <section class="footer-col footer-col--products">
          <h3 class="footer-col-title">{{ t('footer.products') }}</h3>
          <a
            class="footer-link"
            :href="serviceLinks.console"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="externalLinkLabel('footer.relayCn')"
          >
            <span>{{ t('footer.relayCn') }}</span>
            <IconSymbol class="footer-link-icon" name="open" size="12" />
          </a>
          <a
            class="footer-link"
            :href="serviceLinks.maps"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="externalLinkLabel('footer.maps')"
          >
            <span>{{ t('footer.maps') }}</span>
            <IconSymbol class="footer-link-icon" name="open" size="12" />
          </a>
        </section>

        <section class="footer-col footer-col--team">
          <h3 class="footer-col-title">{{ t('footer.team') }}</h3>
          <router-link class="footer-link" to="/About">{{ t('nav.about') }}</router-link>
          <router-link class="footer-link" to="/Projects">{{ t('nav.projects') }}</router-link>
          <a
            class="footer-link"
            :href="serviceLinks.github"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="externalLinkLabel('footer.github')"
          >
            <span>{{ t('footer.github') }}</span>
            <IconSymbol class="footer-link-icon" name="open" size="12" />
          </a>
          <a
            class="footer-link"
            :href="serviceLinks.docs"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="externalLinkLabel('footer.docs')"
          >
            <span>{{ t('footer.docs') }}</span>
            <IconSymbol class="footer-link-icon" name="open" size="12" />
          </a>
          <router-link class="footer-link" to="/Tos">{{ t('footer.tos') }}</router-link>
        </section>

        <section class="footer-col footer-col--contact">
          <h3 class="footer-col-title">{{ t('footer.contact') }}</h3>
          <a class="footer-link" :href="serviceLinks.email">{{ t('footer.email') }}: dr@der.kim</a>
          <p class="footer-text">{{ t('footer.qq') }}</p>
        </section>
      </div>
    </div>

    <div class="page-container footer-meta" v-reveal="{ delay: 40 }">
      <p class="footer-copyright">{{ t('footer.copyright') }}</p>
      <div class="footer-meta-actions">
        <div ref="langWrap" class="footer-lang" @keydown="handleKeydown" @focusout="handleFocusOut">
          <button
            ref="langButton"
            type="button"
            class="footer-lang-button"
            aria-haspopup="listbox"
            :aria-expanded="isLangMenuOpen.toString()"
            :aria-label="t('footer.language')"
            @click="toggleLangMenu"
          >
            <span>{{ locale === 'zh' ? '中文' : 'EN' }}</span>
            <span class="footer-lang-caret" aria-hidden="true">▾</span>
          </button>

          <ul
            v-if="isLangMenuOpen"
            class="footer-lang-menu"
            role="listbox"
            :aria-label="t('footer.language')"
            @pointerdown.self.prevent
          >
            <li role="none">
              <button
                type="button"
                role="option"
                tabindex="-1"
                class="footer-lang-option"
                :aria-selected="(locale === 'zh').toString()"
                @click="selectLocale('zh')"
              >
                <span>中文</span>
                <span v-if="locale === 'zh'" class="footer-lang-check" aria-hidden="true">✓</span>
              </button>
            </li>
            <li role="none">
              <button
                type="button"
                role="option"
                tabindex="-1"
                class="footer-lang-option"
                :aria-selected="(locale === 'en').toString()"
                @click="selectLocale('en')"
              >
                <span>English</span>
                <span v-if="locale === 'en'" class="footer-lang-check" aria-hidden="true">✓</span>
              </button>
            </li>
          </ul>
        </div>
        <span class="footer-version">{{ t('footer.version') }}</span>
      </div>
    </div>
  </footer>
</template>

<style>
.site-footer {
  border-top: 1px solid var(--portal-line);
  background: var(--portal-paper);
}

/* 上半区：品牌说明 + 三列链接，列宽按内容比例分配，避免右侧悬空 */
.footer-main {
  display: grid;
  gap: 30px;
  padding-block: 34px 24px;
}

@media (min-width: 768px) {
  .footer-main {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.55fr);
    gap: 48px;
    padding-block: 44px 32px;
  }
}

.footer-brand-name {
  margin: 0;
  font-size: 26px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.012em;
  color: var(--portal-ink);
}

@media (min-width: 768px) {
  .footer-brand-name {
    font-size: 30px;
  }
}

.footer-brand-desc {
  max-width: 30ch;
  margin: 12px 0 0;
  font-size: 13px;
  line-height: 1.8;
  color: var(--portal-muted);
}

.footer-links {
  display: grid;
  /* 左列放「运营产品 + 联系我们」，右列只有「团队」，所以左列给多一点宽度，
     窄屏（360px）下 Email / QQ 才不会折行 */
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: start;
  gap: 24px 18px;
}

/* 移动端：左列「运营产品 + 联系我们」，右列「团队」跨两行，避免左列下方留一大块空白 */
.footer-col--products {
  grid-column: 1;
  grid-row: 1;
}

.footer-col--team {
  grid-column: 2;
  grid-row: 1 / span 2;
}

.footer-col--contact {
  grid-column: 1;
  grid-row: 2;
}

@media (min-width: 640px) {
  .footer-links {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px;
  }

  .footer-col--products,
  .footer-col--team,
  .footer-col--contact {
    grid-column: auto;
    grid-row: auto;
  }
}

.footer-col {
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-top: 1px solid var(--portal-line);
  padding-top: 12px;
}

.footer-col-title {
  margin: 0 0 4px;
  font-size: 11px;
  font-weight: 900;
  line-height: 1.5;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--portal-blue);
}

/* 链接统一 44px 触控高度，行距由 min-height 撑开，不再靠零散 margin */
.footer-link,
.footer-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--portal-ink-soft);
}

.footer-link {
  transition: color 0.18s ease;
}

.footer-link:hover,
.footer-link:focus-visible {
  color: var(--portal-blue);
}

.footer-link-icon {
  flex: 0 0 auto;
  opacity: 0.45;
}

.footer-text {
  margin: 0;
}

/* 下半区：版权 + 语言/版本/服务入口，桌面两端对齐 */
.footer-meta {
  display: grid;
  gap: 6px;
  align-items: center;
  border-top: 1px solid var(--portal-line);
  padding-block: 10px 16px;
  font-size: 11px;
  font-weight: 800;
  color: var(--portal-muted);
}

@media (min-width: 768px) {
  .footer-meta {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 20px;
  }
}

@media (max-width: 767px) {
  .footer-meta {
    gap: 2px;
    padding-block: 6px 14px;
  }

  .footer-meta-actions {
    width: 100%;
    gap: 0 12px;
  }

  /* 移动端：语言按钮在左，版本号推到最右 */
  .footer-version {
    margin-left: auto;
  }
}

.footer-copyright {
  max-width: 70ch;
  margin: 0;
  line-height: 1.7;
}

.footer-meta-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 14px;
}

/* 语言切换：镂空按钮 + 向上弹出的选项列表（底栏贴底，往上开不会出可视区） */
.footer-lang {
  position: relative;
}

.footer-lang-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  appearance: none;
  min-width: 44px;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--portal-line);
  border-radius: 8px;
  background: transparent;
  color: var(--portal-ink-soft);
  font: inherit;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    color 0.18s ease,
    background-color 0.18s ease;
}

.footer-lang-button:hover {
  border-color: var(--portal-blue);
  color: var(--portal-blue);
}

.footer-lang-button[aria-expanded="true"] {
  border-color: var(--portal-blue);
  background: rgba(0, 115, 176, 0.06);
  color: var(--portal-blue);
}

.footer-lang-caret {
  font-size: 9px;
  line-height: 1;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.footer-lang-button[aria-expanded="true"] .footer-lang-caret {
  transform: rotate(180deg);
}

.footer-lang-menu {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 0;
  z-index: 20;
  min-width: 132px;
  margin: 0;
  padding: 4px;
  list-style: none;
  border: 1px solid var(--portal-line);
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 16px 36px rgba(17, 19, 25, 0.16);
  animation: langMenuIn 0.16s ease-out both;
}

@keyframes langMenuIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

.footer-lang-menu li {
  margin: 0;
}

.footer-lang-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-width: 44px;
  min-height: 44px;
  padding: 0 12px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--portal-ink-soft);
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.footer-lang-option:hover,
.footer-lang-option:focus-visible {
  background: rgba(0, 115, 176, 0.08);
  color: var(--portal-blue);
}

.footer-lang-option[aria-selected="true"] {
  color: var(--portal-blue);
}

.footer-lang-check {
  font-size: 12px;
  line-height: 1;
}
</style>
