<script setup>
import { useI18n } from '../../i18n';

const { locale, setLocale, t } = useI18n();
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
          <a class="flex items-center gap-1.5 text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" href="https://dash.rw.der.kim" target="_blank" rel="noopener noreferrer">
            <span>{{ t('footer.relayCn') }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3 w-3 opacity-50" aria-hidden="true">
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </a>
          <a class="mt-2 flex items-center gap-1.5 text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" href="https://maps.rw.nebulapause.com" target="_blank" rel="noopener noreferrer">
            <span>{{ t('footer.maps') }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3 w-3 opacity-50" aria-hidden="true">
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </a>
        </div>

        <div class="border-t border-slate-900/10 pt-3">
          <span class="mb-3 block text-[11px] font-black uppercase tracking-[0.16em] text-[var(--portal-blue)]">{{ t('footer.team') }}</span>
          <a class="flex items-center gap-1.5 text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" href="https://github.com/RELAY-CN" target="_blank" rel="noopener noreferrer">
            <span>{{ t('footer.github') }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3 w-3 opacity-50" aria-hidden="true">
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </a>
          <a class="mt-2 flex items-center gap-1.5 text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" href="https://www.yuque.com/derdct/relay-cn/join" target="_blank" rel="noopener noreferrer">
            <span>{{ t('footer.docs') }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3 w-3 opacity-50" aria-hidden="true">
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </a>
          <router-link class="mt-2 block text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" to="/Tos">
            {{ t('footer.tos') }}
          </router-link>
        </div>

        <div class="col-span-2 border-t border-slate-900/10 pt-3 sm:col-span-1">
          <span class="mb-3 block text-[11px] font-black uppercase tracking-[0.16em] text-[var(--portal-blue)]">{{ t('footer.contact') }}</span>
          <a class="block text-sm font-semibold leading-6 text-[var(--portal-ink-soft)] transition hover:text-[var(--portal-blue)]" href="mailto:dr@der.kim">Email: dr@der.kim</a>
          <p class="mt-2 text-sm font-semibold leading-6 text-[var(--portal-ink-soft)]">Tencent QQ: 1346535085</p>
        </div>
      </div>
    </div>

    <div class="page-container grid gap-3 border-t border-slate-900/10 py-4 text-[11px] font-black text-[var(--portal-muted)] md:text-xs lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-center">
      <p class="m-0 max-w-[300px] leading-5 md:max-w-none">{{ t('footer.copyright') }}</p>
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
        <button type="button" class="appearance-none cursor-pointer border-0 bg-transparent p-0 font-[inherit] transition hover:text-[var(--portal-blue)]" :class="{ 'text-[var(--portal-blue)]': locale === 'en' }" @click="setLocale('en')">EN</button>
        <span aria-hidden="true">·</span>
        <button type="button" class="appearance-none cursor-pointer border-0 bg-transparent p-0 font-[inherit] transition hover:text-[var(--portal-blue)]" :class="{ 'text-[var(--portal-blue)]': locale === 'zh' }" @click="setLocale('zh')">中文</button>
        <span>VER. 2026.05</span>
      </div>
      <strong class="flex items-center gap-2 text-[var(--portal-blue)] lg:justify-self-end">
        <span class="h-1.5 w-1.5 rounded-full bg-[var(--portal-blue)] animate-[pulse_1.8s_ease-out_infinite]"></span>
        SYSTEM ONLINE
      </strong>
    </div>
  </footer>
</template>
