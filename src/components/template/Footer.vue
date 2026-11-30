<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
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
};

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
  if (event.key === 'Escape' && isLangMenuOpen.value) {
    closeLangMenu();
    langButton.value?.focus();
  }
};

onMounted(() => {
  document.addEventListener('pointerdown', handleDocumentPointerDown);
  document.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handleDocumentPointerDown);
  document.removeEventListener('keydown', handleKeydown);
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
          <router-link class="footer-link" to="/Sponsorship">{{ t('footer.sponsorship') }}</router-link>
        </section>

        <section class="footer-col footer-col--contact">
          <h3 class="footer-col-title">{{ t('footer.contact') }}</h3>
          <a class="footer-link" href="mailto:dr@der.kim">Email: dr@der.kim</a>
          <p class="footer-text">{{ t('footer.qq') }}</p>
        </section>
      </div>
    </div>

    <div class="page-container footer-meta" v-reveal="{ delay: 40 }">
      <p class="footer-copyright">{{ t('footer.copyright') }}</p>
      <div class="footer-meta-actions">
        <div ref="langWrap" class="footer-lang">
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
          >
            <li role="none">
              <button
                type="button"
                role="option"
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
