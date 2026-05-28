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
  { major: '2', unit: '亿人次', suffix: '+', label: t('home.servedPlayers'), note: t('home.servedPlayersNote') },
  { major: '1200', unit: '万', suffix: '+', label: t('home.uplist'), note: t('home.uplistNote') },
  { major: '3000', unit: '万', suffix: '', label: t('home.rooms'), note: t('home.roomsNote') },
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
      <div class="page-container hero-meta" aria-hidden="true">
        <span>{{ t('home.heroIssue') }}</span>
        <span>/</span>
        <span>{{ t('home.heroVolume') }}</span>
        <span>/</span>
        <span>{{ t('home.heroRegions') }}</span>
        <strong>{{ t('home.heroNetwork') }}</strong>
      </div>
      <div class="page-container hero-layout">
        <div class="hero-copy">
          <h1 id="hero-title" class="hero-title">
            <span class="title-kicker">
              <span class="hero-badge">{{ t('home.heroBadge') }}</span>
              <span>— 01 / {{ t('home.heroKicker') }}</span>
            </span>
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
        <div class="hero-visual" aria-hidden="true">
          <div class="hero-visual-brand">RELAY-CN</div>
          <div class="hero-figure-label">FIG. 01 / PLAYER ROUTING</div>
          <div class="hero-routing">
            <span class="route-line route-line-a"></span>
            <span class="route-line route-line-b"></span>
            <span class="route-node route-node-core">
              <b>RCN</b>
              <small>CORE</small>
            </span>
            <span class="route-node route-node-north">
              <b>CN</b>
              <small>NORTH</small>
            </span>
            <span class="route-node route-node-east">
              <b>CN</b>
              <small>EAST</small>
            </span>
            <span class="route-node route-node-hk">
              <b>HK</b>
              <small>EDGE</small>
            </span>
          </div>
          <div class="hero-visual-foot">RELAY-CN · 8+ NODES · LIVE</div>
        </div>
      </div>
    </section>

    <section class="metrics-section" aria-label="运营能力摘要">
      <div class="page-container metrics-layout">
        <div class="metrics-intro">
          <p class="section-eyebrow">— 02 / {{ t('home.performance') }}</p>
          <h2>{{ t('home.performanceTitle') }}</h2>
          <p>{{ t('home.performanceDesc') }}</p>
        </div>
        <div class="metrics-grid">
          <div class="metric-item" v-for="metric in metrics" :key="metric.label">
            <small>{{ metric.label }}</small>
            <div class="metric-value" :aria-label="`${metric.major}${metric.unit}${metric.suffix}`">
              <strong>{{ metric.major }}</strong>
              <span>{{ metric.unit }}</span>
              <sup v-if="metric.suffix">{{ metric.suffix }}</sup>
            </div>
            <p>{{ metric.note }}</p>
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
