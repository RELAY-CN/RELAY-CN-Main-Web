<script setup>
import Footer from "../../components/template/Footer.vue";
import { computed } from 'vue';
import { useI18n } from '../../i18n';

const { t } = useI18n();

const links = computed(() => [
  {
    name: 'Fancy-CN',
    url: 'https://fancy.someo.top/',
    desc: 'RELAY-幻想天域 (CN)',
  },
  {
    name: 'Rank-CN',
    url: 'https://xmrank.someo.top/',
    desc: '小明排位 (CN)',
  },
  {
    name: 'SimpCloud',
    url: 'https://v2.simpcloud.cn/',
    desc: '简幻云',
  },
  {
    name: 'RELAY-CN GitHub',
    url: 'https://github.com/RELAY-CN',
    desc: t('links.githubDesc'),
  },
  {
    name: 'Rusted Warfare Maps',
    url: 'https://maps.rw.nebulapause.com',
    desc: t('links.mapsDesc'),
  },
  {
    name: t('links.docsName'),
    url: 'https://www.yuque.com/derdct/relay-cn/join',
    desc: t('links.docsDesc'),
  },
]);

const fallbackIcon = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDJDNi40NzcgMiAyIDYuNDc3IDIgMTJzNC40NzcgMTAgMTAgMTAgMTAtNC40NzcgMTAtMTBTMTcuNTIzIDIgMTIgMnptMCAyYzQuNDE4IDAgOCAzLjU4MiA4IDhzLTMuNTgyIDgtOCA4LTgtMy41ODItOC04IDMuNTgyLTggOC04eiIgZmlsbD0iIzExMTMxOSIvPjwvc3ZnPg==';

const getFavicon = (url) => {
  try {
    const domain = new URL(url).hostname;
    return `https://${domain}/favicon.ico`;
  } catch {
    return fallbackIcon;
  }
};
</script>

<template>
  <section class="bg-[var(--portal-paper)] pb-8 pt-20 md:pb-10 md:pt-24">
    <div class="page-container">
      <p class="section-eyebrow">{{ t('links.resources') }}</p>
      <h1 class="mt-4 max-w-3xl text-[clamp(34px,4.4vw,56px)] font-black leading-[1.06] text-[var(--portal-ink)]">
        {{ t('links.title') }}
      </h1>
      <p class="mt-4 max-w-[760px] text-[17px] leading-[1.8] text-[var(--portal-muted)]">
        {{ t('links.desc') }}
      </p>
    </div>
  </section>

  <section class="border-b border-slate-900/10 bg-[var(--portal-paper)] pb-20 pt-0 md:pb-24">
    <div class="page-container link-directory-heading border-t border-slate-900/10 pt-7 md:pt-9">
      <div class="grid gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-end">
        <div>
          <p class="section-eyebrow">{{ t('links.directory') }}</p>
          <h2 class="m-0 max-w-[660px] text-[clamp(30px,3.2vw,42px)] font-black leading-[1.1] text-[var(--portal-ink)]">{{ t('links.directoryTitle') }}</h2>
        </div>
        <p class="m-0 max-w-[660px] text-[16px] leading-[1.85] text-[var(--portal-muted)] lg:justify-self-end">
          {{ t('links.directoryDesc') }}
        </p>
      </div>
    </div>

    <div class="page-container link-card-grid mt-8 grid gap-px border border-slate-900/10 bg-slate-900/10 md:mt-10 md:grid-cols-2 xl:grid-cols-3">
      <a
        v-for="link in links"
        :key="link.name"
        class="grid min-h-[136px] grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-4 bg-[rgba(244,248,251,0.58)] p-5 text-inherit transition duration-200 hover:-translate-y-0.5 hover:bg-[rgba(251,253,255,0.84)] hover:shadow-[0_14px_34px_rgba(17,19,25,0.08)]"
        :href="link.url"
        target="_blank"
        rel="noopener"
      >
        <img
          :src="getFavicon(link.url)"
          :alt="link.name"
          class="h-10 w-10 object-contain"
          @error="e => e.target.src = fallbackIcon"
        >
        <span>
          <strong class="block text-[17px] font-semibold text-[var(--portal-ink)]">{{ link.name }}</strong>
          <small class="mt-1.5 block text-[13px] text-[var(--portal-muted)]">{{ link.desc }}</small>
        </span>
        <i class="mdi mdi-open-in-new text-[var(--portal-muted)]" aria-hidden="true"></i>
      </a>
    </div>
  </section>

  <Footer></Footer>
</template>
