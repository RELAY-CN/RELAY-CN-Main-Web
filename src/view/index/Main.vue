<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import Footer from "../../components/template/Footer.vue";
import { useI18n } from '../../i18n';

const githubUrl = 'https://github.com/RELAY-CN';
const mapsUrl = 'https://maps.rw.nebulapause.com';
const joinGuideUrl = 'https://www.yuque.com/derdct/relay-cn/join';
const typedLine = ref('');
let typingTimer = null;
const { locale, t } = useI18n();

const heroTypingText = computed(() => t('home.heroLine'));

const foundationStats = computed(() => [
  { label: t('home.founded'), value: '2021' },
  { label: t('home.team'), value: 'NebulaPause / RELAY-CN' },
]);

const metrics = computed(() => [
  { value: '2亿人次+', label: t('home.servedPlayers') },
  { value: '1200万+', label: t('home.uplist') },
  { value: '3000万+', label: t('home.rooms') },
]);

const capabilities = computed(() => [
  {
    icon: 'mdi-server-network',
    title: t('home.capabilityServer'),
    text: t('home.capabilityServerText'),
  },
  {
    icon: 'mdi-router-network',
    title: t('home.capabilityLatency'),
    text: t('home.capabilityLatencyText'),
  },
  {
    icon: 'mdi-github',
    title: t('home.capabilityProjects'),
    text: t('home.capabilityProjectsText'),
  },
  {
    icon: 'mdi-map-search-outline',
    title: t('home.capabilityMaps'),
    text: t('home.capabilityMapsText'),
  },
]);

const serviceLinks = computed(() => [
  { title: t('home.docs'), desc: t('home.docsDesc'), url: joinGuideUrl, icon: 'mdi-book-open-page-variant' },
  { title: t('home.projects'), desc: t('home.projectsDesc'), url: githubUrl, icon: 'mdi-github' },
  { title: t('home.maps'), desc: t('home.mapsDesc'), url: mapsUrl, icon: 'mdi-map-outline' },
]);

const resourcePreviewItems = computed(() => [
  {
    title: t('home.docs'),
    label: 'Docs',
    image: 'https://images.nebulapause.com/i/2026/05/28/6a17d302926c4.png',
  },
  {
    title: t('home.maps'),
    label: 'Maps',
    image: 'https://images.nebulapause.com/i/2026/05/28/6a17d2ac01eb3.png',
  },
  {
    title: t('home.projects'),
    label: 'Public Projects',
    image: 'https://images.nebulapause.com/i/2026/05/28/6a17d354e60f9.png',
  },
]);

const nodes = [
  { city: '成都', style: { left: '74%', top: '52%' } },
  { city: '北京', style: { left: '76%', top: '44%' } },
  { city: '镇江', style: { left: '78%', top: '50%' } },
  { city: '绍兴', style: { left: '79%', top: '53%' } },
  { city: '广州', style: { left: '76%', top: '58%' } },
  { city: 'Hong Kong', style: { left: '77%', top: '61%' } },
];

const providerLogos = [
  { src: new URL('../../assets/image/coop/pccw.a8170082.svg', import.meta.url).href, alt: 'PCCW' },
  { src: new URL('../../assets/image/coop/ntt.43b79005.svg', import.meta.url).href, alt: 'NTT Communications' },
  { src: new URL('../../assets/image/coop/telia.cc774df0.svg', import.meta.url).href, alt: 'Telia' },
  { src: new URL('../../assets/image/coop/he.704c85cf.svg', import.meta.url).href, alt: 'Hurricane Electric' },
  { src: new URL('../../assets/image/coop/cogent.580d5411.svg', import.meta.url).href, alt: 'Cogent Communications' },
  { src: new URL('../../assets/image/coop/ali.02f9c6af.svg', import.meta.url).href, alt: 'Alibaba Cloud' },
  { src: new URL('../../assets/image/coop/tx.bc5549b3.svg', import.meta.url).href, alt: 'Tencent Cloud' },
  { src: new URL('../../assets/image/coop/hw.931deb9e.svg', import.meta.url).href, alt: 'Huawei Cloud' },
  { src: new URL('../../assets/image/coop/ct.81b70eeb.svg', import.meta.url).href, alt: 'China Telecom' },
  { src: new URL('../../assets/image/coop/cm.7c2e6087.svg', import.meta.url).href, alt: 'China Mobile' },
  { src: new URL('../../assets/image/coop/cu.6c7525cd.svg', import.meta.url).href, alt: 'China Unicom' },
];

const providerTickerLogos = [...providerLogos, ...providerLogos];

const startHeroTyping = () => {
  typedLine.value = '';
  let index = 0;
  const text = heroTypingText.value;
  typingTimer = window.setInterval(() => {
    index += 1;
    typedLine.value = text.slice(0, index);
    if (index >= text.length) {
      window.clearInterval(typingTimer);
      typingTimer = null;
    }
  }, 48);
};

onMounted(() => {
  startHeroTyping();
});

watch(locale, () => {
  if (typingTimer) {
    window.clearInterval(typingTimer);
    typingTimer = null;
  }
  startHeroTyping();
});

onBeforeUnmount(() => {
  if (typingTimer) {
    window.clearInterval(typingTimer);
  }
});
</script>

<template>
  <main class="enterprise-page">
    <section class="portal-hero" aria-labelledby="hero-title">
      <div class="hero-backdrop"></div>
      <div class="hero-grid-layer" aria-hidden="true"></div>
      <div class="hero-signal-layer" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div class="page-container hero-layout">
        <div class="hero-copy">
          <h1 id="hero-title" class="hero-title">
            <span class="title-kicker">{{ t('home.heroKicker') }}</span>
            <span class="title-main">RELAY-CN</span>
            <span class="typing-text">
              {{ typedLine }}
              <span class="typing-caret" aria-hidden="true"></span>
            </span>
          </h1>
          <p class="hero-lead">
            {{ t('home.heroLead') }}
          </p>
          <div class="hero-foundation" aria-label="RELAY-CN 基础信息">
            <div class="hero-foundation-item" v-for="item in foundationStats" :key="item.label">
              <span>{{ item.label }}</span>
              <strong>{{ item.value }}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="border-y border-slate-900/10 bg-[var(--portal-paper)]" aria-label="运营能力摘要">
      <div class="page-container grid min-h-[260px] grid-cols-[minmax(320px,0.9fr)_minmax(0,1.35fr)] items-stretch max-[991px]:grid-cols-1">
        <div class="flex flex-col justify-center gap-3 border-r border-slate-900/10 py-11 pr-14 max-[991px]:border-r-0 max-[991px]:border-b max-[991px]:py-6 max-[991px]:pr-0">
          <p class="section-eyebrow">— 02 / {{ t('home.performance') }}</p>
          <h2 class="m-0 max-w-[380px] text-4xl font-black leading-[1.08] text-[var(--portal-ink)] max-[640px]:text-2xl">{{ t('home.performanceTitle') }}</h2>
          <p class="m-0 max-w-[360px] text-[15px] leading-[1.8] text-[var(--portal-muted)]">{{ t('home.performanceDesc') }}</p>
        </div>
        <div class="grid grid-cols-3 max-[991px]:grid-cols-2 max-[640px]:grid-cols-1">
          <div class="min-h-[260px] border-r border-slate-900/10 px-7 pb-10 pt-14 last:border-r-0 max-[991px]:min-h-[180px] max-[991px]:border-b max-[991px]:last:border-b-0 max-[640px]:min-h-28 max-[640px]:border-r-0 max-[640px]:px-[18px] max-[640px]:py-6" v-for="metric in metrics" :key="metric.label">
            <span class="block text-[clamp(48px,4.7vw,78px)] font-extrabold leading-none text-[var(--portal-ink)] max-[640px]:text-[34px]">{{ metric.value }}</span>
            <p class="mt-[18px] text-sm font-extrabold text-[var(--portal-muted)]">{{ metric.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="overflow-hidden bg-[var(--portal-paper)] pt-9 text-[var(--portal-ink)]">
      <div class="page-container mb-[18px] flex max-w-[860px] flex-col items-center text-center">
        <h2 class="m-0 text-[13px] font-black leading-[1.35] text-[var(--portal-ink)]">{{ t('home.partnersTitle') }}</h2>
        <p class="mx-auto mb-0 mt-[7px] max-w-[740px] text-xs leading-[1.62] text-[var(--portal-muted)]">
          {{ t('home.partnersDesc') }}
        </p>
      </div>
      <div class="provider-ticker" aria-label="合作伙伴">
        <div class="provider-track">
          <span class="provider-logo" v-for="(provider, index) in providerTickerLogos" :key="`${provider.alt}-${index}`">
            <img :src="provider.src" :alt="index < providerLogos.length ? provider.alt : ''">
          </span>
        </div>
      </div>
    </section>

    <section class="portal-section">
      <div class="page-container split-heading">
        <div>
          <p class="section-eyebrow">{{ t('home.serviceEyebrow') }}</p>
          <h2>{{ t('home.serviceTitle') }}</h2>
        </div>
        <p>
          {{ t('home.serviceDesc') }}
        </p>
      </div>

      <div class="page-container capability-grid">
        <article class="capability-card" v-for="item in capabilities" :key="item.title">
          <i class="mdi" :class="item.icon" aria-hidden="true"></i>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section class="portal-section portal-section-muted">
      <div class="page-container resource-layout">
        <div class="ops-preview" aria-label="RELAY-CN 服务能力概览">
          <div class="ops-preview-head">
            <span>CONNECTIVITY</span>
            <strong>RELAY-CN</strong>
          </div>
          <div class="ops-chart">
            <figure class="ops-card" v-for="item in resourcePreviewItems" :key="item.title">
              <img :src="item.image" :alt="item.title">
              <figcaption>
                <span>{{ item.label }}</span>
                <strong>{{ item.title }}</strong>
              </figcaption>
            </figure>
          </div>
          <div class="ops-preview-grid">
            <span>Low Latency</span>
            <span>Public Projects</span>
            <span>Maps</span>
            <span>Docs</span>
          </div>
        </div>
        <div class="resource-copy">
          <p class="section-eyebrow">{{ t('home.serviceEntry') }}</p>
          <h2>{{ t('home.serviceEntryTitle') }}</h2>
          <p>
            {{ t('home.serviceEntryDesc') }}
          </p>
        </div>
        <div class="resource-list">
          <a class="resource-link" v-for="link in serviceLinks" :key="link.title" :href="link.url" target="_blank" rel="noopener">
            <i class="mdi" :class="link.icon" aria-hidden="true"></i>
            <span>
              <strong>{{ link.title }}</strong>
              <small>{{ link.desc }}</small>
            </span>
            <i class="mdi mdi-open-in-new" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>

    <section class="portal-section">
      <div class="page-container network-layout">
        <div>
          <p class="section-eyebrow">{{ t('home.network') }}</p>
          <h2>{{ t('home.networkTitle') }}</h2>
          <p>
            {{ t('home.networkDesc') }}
          </p>
          <ul class="node-list">
            <li v-for="node in nodes" :key="node.city">{{ node.city }}</li>
          </ul>
        </div>
        <div class="topology-map" :aria-label="t('home.worldMap')">
          <img alt="World Map" src="../../assets/image/world-map.svg">
          <span class="map-node" v-for="node in nodes" :key="`${node.city}-pin`" :style="node.style">
            <span></span>
            {{ node.city }}
          </span>
        </div>
      </div>
    </section>

  </main>

  <Footer></Footer>
</template>
