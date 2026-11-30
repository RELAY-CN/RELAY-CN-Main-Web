<script setup>
import Footer from "../../components/template/Footer.vue";
import IconSymbol from "../../components/IconSymbol.vue";
import { computed } from 'vue';
import { serviceLinks } from '../../data/serviceLinks';
import { useI18n } from '../../i18n';

const { t } = useI18n();

const links = computed(() => [
  {
    name: t('links.fancyName'),
    url: 'https://fancy.someo.top/',
    desc: t('links.fancyDesc'),
    mark: 'FC',
    markTone: 'sky',
  },
  {
    name: t('links.rankName'),
    url: 'https://xmrank.someo.top/',
    desc: t('links.rankDesc'),
    mark: 'RC',
    markTone: 'green',
  },
  {
    name: t('links.simpCloudName'),
    url: 'https://v2.simpcloud.cn/',
    desc: t('links.simpCloudDesc'),
    mark: 'SC',
    markTone: 'amber',
  },
  {
    name: t('links.githubName'),
    url: serviceLinks.github,
    desc: t('links.githubDesc'),
    mark: 'GH',
    markTone: 'slate',
  },
  {
    name: t('links.mapsName'),
    url: serviceLinks.maps,
    desc: t('links.mapsDesc'),
    mark: 'MP',
    markTone: 'teal',
  },
  {
    name: t('links.docsName'),
    url: serviceLinks.docs,
    desc: t('links.docsDesc'),
    mark: 'DOC',
    markTone: 'violet',
  },
]);

const externalLinkLabel = (name, desc) => {
  const separator = t('common.labelSeparator');
  return `${name}${separator}${desc.replace(/[。.!！?？]+$/, '')}${separator}${t('common.newWindowLabel')}`;
};
</script>

<template>
  <main id="main-content" tabindex="-1">
    <section class="bg-[var(--portal-paper)] pb-[24px] pt-[44px] md:pb-10 md:pt-24">
      <div class="page-container" v-reveal>
        <p class="section-eyebrow">{{ t('links.resources') }}</p>
        <h1 class="mt-[16px] max-w-3xl text-[32px] font-black leading-[1.08] text-[var(--portal-ink)] md:text-[clamp(34px,4.4vw,56px)] md:leading-[1.06]">
          {{ t('links.title') }}
        </h1>
        <p class="mt-[14px] max-w-[760px] text-[15px] leading-[1.75] text-[var(--portal-muted)] md:text-[17px] md:leading-[1.8]">
          {{ t('links.desc') }}
        </p>
      </div>
    </section>

    <section class="border-b border-slate-900/10 bg-[var(--portal-paper)] pb-[40px] pt-0 md:pb-24">
      <div class="page-container border-t border-slate-900/10 pt-6 md:pt-9">
        <div class="grid gap-[16px] lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-end">
          <div v-reveal>
            <p class="section-eyebrow">{{ t('links.directory') }}</p>
            <h2 class="m-0 max-w-[660px] text-[29px] font-black leading-[1.1] text-[var(--portal-ink)] md:text-[clamp(30px,3.2vw,42px)]">{{ t('links.directoryTitle') }}</h2>
          </div>
          <p
            class="m-0 max-w-[660px] text-[14px] leading-[1.8] text-[var(--portal-muted)] md:text-[16px] md:leading-[1.85] lg:justify-self-end"
            v-reveal="{ delay: 80 }"
          >
            {{ t('links.directoryDesc') }}
          </p>
        </div>
      </div>

      <div class="page-container mt-[20px] grid gap-[12px] !border-0 !bg-transparent md:mt-10 md:grid-cols-2 md:gap-4 xl:grid-cols-3">
        <a
          v-for="(link, index) in links"
          :key="link.name"
          v-reveal="{ delay: index * 60 }"
          class="grid min-h-[92px] grid-cols-[38px_minmax(0,1fr)_18px] items-center gap-[12px] rounded-[8px] !border !border-slate-900/10 bg-[rgba(251,253,255,0.72)] p-[16px] text-inherit shadow-[0_10px_28px_rgba(17,19,25,0.04)] transition duration-200 hover:-translate-y-0.5 hover:bg-[rgba(251,253,255,0.92)] hover:shadow-[0_14px_34px_rgba(17,19,25,0.08)] md:min-h-[124px] md:grid-cols-[40px_minmax(0,1fr)_auto] md:gap-4 md:p-5"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="externalLinkLabel(link.name, link.desc)"
        >
          <span class="flex h-[38px] w-[38px] items-center justify-center rounded-[8px] bg-white/70 ring-1 ring-slate-900/10 md:h-10 md:w-10 md:bg-transparent md:ring-0">
            <span :class="['link-mark__badge', `link-mark__badge--${link.markTone}`]" aria-hidden="true">
              {{ link.mark }}
            </span>
          </span>
          <span>
            <strong class="block text-[16px] font-semibold leading-tight text-[var(--portal-ink)] md:text-[17px]">{{ link.name }}</strong>
            <small class="mt-1.5 block text-[12px] leading-[1.45] text-[var(--portal-muted)] md:text-[13px]">{{ link.desc }}</small>
          </span>
          <IconSymbol class="link-open-icon text-[var(--portal-muted)]" name="open" size="18" />
        </a>
      </div>
    </section>
  </main>

  <Footer></Footer>
</template>
