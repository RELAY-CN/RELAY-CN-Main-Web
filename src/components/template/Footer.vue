<script setup>
import IconSymbol from '../IconSymbol.vue';
import { serviceLinks } from '../../data/serviceLinks';
import { useI18n } from '../../i18n';

const { locale, setLocale, t } = useI18n();

const externalLinkLabel = (labelKey) => `${t(labelKey)}${t('common.labelSeparator')}${t('common.newWindowLabel')}`;
</script>

<template>
  <footer id="footer" class="border-t border-slate-900/10 bg-[var(--portal-paper)]">
    <div class="page-container grid gap-7 py-9 md:gap-8 md:py-12 lg:grid-cols-[1.05fr_1.35fr]">
      <div class="max-w-md">
        <h2 class="m-0 text-[26px] font-black leading-none text-[var(--portal-ink)] md:text-[28px]">RELAY-CN</h2>
        <p class="mt-3 max-w-sm text-[13px] leading-7 text-[var(--portal-muted)] md:mt-4 md:text-sm">
          {{ t('footer.desc') }}
        </p>
      </div>

      <div class="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 md:gap-8">
        <div class="border-t border-slate-900/10 pt-3">
          <span class="mb-3 block text-[11px] font-black uppercase tracking-[0.16em] text-[var(--portal-blue)]">{{ t('footer.products') }}</span>
          <a class="flex items-center gap-1.5 text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" :href="serviceLinks.console" target="_blank" rel="noopener noreferrer" :aria-label="externalLinkLabel('footer.relayCn')">
            <span>{{ t('footer.relayCn') }}</span>
            <IconSymbol class="opacity-50" name="open" size="12" />
          </a>
          <a class="mt-2 flex items-center gap-1.5 text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" :href="serviceLinks.maps" target="_blank" rel="noopener noreferrer" :aria-label="externalLinkLabel('footer.maps')">
            <span>{{ t('footer.maps') }}</span>
            <IconSymbol class="opacity-50" name="open" size="12" />
          </a>
        </div>

        <div class="border-t border-slate-900/10 pt-3">
          <span class="mb-3 block text-[11px] font-black uppercase tracking-[0.16em] text-[var(--portal-blue)]">{{ t('footer.team') }}</span>
          <a class="flex items-center gap-1.5 text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" :href="serviceLinks.github" target="_blank" rel="noopener noreferrer" :aria-label="externalLinkLabel('footer.github')">
            <span>{{ t('footer.github') }}</span>
            <IconSymbol class="opacity-50" name="open" size="12" />
          </a>
          <a class="mt-2 flex items-center gap-1.5 text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" :href="serviceLinks.docs" target="_blank" rel="noopener noreferrer" :aria-label="externalLinkLabel('footer.docs')">
            <span>{{ t('footer.docs') }}</span>
            <IconSymbol class="opacity-50" name="open" size="12" />
          </a>
          <router-link class="mt-2 block text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" to="/Tos">
            {{ t('footer.tos') }}
          </router-link>
        </div>

        <div class="col-span-2 border-t border-slate-900/10 pt-3 sm:col-span-1">
          <span class="mb-3 block text-[11px] font-black uppercase tracking-[0.16em] text-[var(--portal-blue)]">{{ t('footer.contact') }}</span>
          <a class="block text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" href="mailto:dr@der.kim">Email: dr@der.kim</a>
          <p class="mt-2 text-sm font-semibold leading-6 text-[var(--portal-ink-soft)]">{{ t('footer.qq') }}</p>
        </div>
      </div>
    </div>

    <div class="page-container grid gap-3 border-t border-slate-900/10 py-4 text-[11px] font-black text-[var(--portal-muted)] md:text-xs lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-center">
      <p class="m-0 max-w-[300px] leading-5 md:max-w-none">{{ t('footer.copyright') }}</p>
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
        <button type="button" class="inline-flex min-h-6 min-w-6 appearance-none cursor-pointer items-center justify-center border-0 bg-transparent px-1 py-0 font-[inherit] leading-none transition hover:text-[var(--portal-blue)]" :class="{ 'text-[var(--portal-blue)]': locale === 'en' }" :aria-pressed="(locale === 'en').toString()" @click="setLocale('en')">EN</button>
        <span aria-hidden="true">·</span>
        <button type="button" class="inline-flex min-h-6 min-w-6 appearance-none cursor-pointer items-center justify-center border-0 bg-transparent px-1 py-0 font-[inherit] leading-none transition hover:text-[var(--portal-blue)]" :class="{ 'text-[var(--portal-blue)]': locale === 'zh' }" :aria-pressed="(locale === 'zh').toString()" @click="setLocale('zh')">中文</button>
        <span>{{ t('footer.version') }}</span>
      </div>
      <strong class="flex items-center gap-2 text-[var(--portal-blue)] lg:justify-self-end">
        <span class="h-1.5 w-1.5 rounded-full bg-[var(--portal-blue)] animate-[pulse_1.8s_ease-out_infinite]"></span>
        {{ t('footer.statusOnline') }}
      </strong>
    </div>
  </footer>
</template>
