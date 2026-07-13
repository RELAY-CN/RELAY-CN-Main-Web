<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import Footer from "../../components/template/Footer.vue";
import IconSymbol from "../../components/IconSymbol.vue";
import { serviceLinks } from '../../data/serviceLinks';
import { useI18n } from '../../i18n';

const typedLine = ref('');
const prefersReducedMotion = ref(false);
const isProviderPaused = ref(false);
let typingTimer = null;
let reducedMotionQuery = null;
const { locale, t } = useI18n();

const heroTypingText = computed(() => t('home.heroLine'));

const foundationStats = computed(() => [
  { label: t('home.founded'), value: '2021' },
  { label: t('home.team'), value: 'NebulaPause / RELAY-CN', isTeam: true },
]);

const metrics = computed(() => [
  {
    major: t('home.servedPlayersMajor'),
    unit: t('home.servedPlayersUnit'),
    suffix: '+',
    label: t('home.servedPlayers'),
    note: t('home.servedPlayersNote'),
  },
  {
    major: t('home.uplistMajor'),
    unit: t('home.uplistUnit'),
    suffix: '+',
    label: t('home.uplist'),
    note: t('home.uplistNote'),
  },
  {
    major: t('home.roomsMajor'),
    unit: t('home.roomsUnit'),
    suffix: '+',
    label: t('home.rooms'),
    note: t('home.roomsNote'),
  },
]);

const capabilities = computed(() => [
  {
    icon: 'server',
    title: t('home.capabilityServer'),
    text: t('home.capabilityServerText'),
  },
  {
    icon: 'network',
    title: t('home.capabilityLatency'),
    text: t('home.capabilityLatencyText'),
  },
  {
    icon: 'github',
    title: t('home.capabilityProjects'),
    text: t('home.capabilityProjectsText'),
  },
  {
    icon: 'mapSearch',
    title: t('home.capabilityMaps'),
    text: t('home.capabilityMapsText'),
  },
]);

const resourceLinks = computed(() => [
  { title: t('home.docs'), desc: t('home.docsDesc'), url: serviceLinks.docs, icon: 'book' },
  { title: t('home.projects'), desc: t('home.projectsDesc'), url: serviceLinks.github, icon: 'github' },
  { title: t('home.maps'), desc: t('home.mapsDesc'), url: serviceLinks.maps, icon: 'map' },
]);

const externalLinkLabel = (title, desc) => {
  const separator = t('common.labelSeparator');
  return `${title}${separator}${desc.replace(/[。.!！?？]+$/, '')}${separator}${t('common.newWindowLabel')}`;
};

const nodePositions = [
  { key: 'chengdu', cityKey: 'home.nodeChengdu', style: { left: '74%', top: '52%' } },
  { key: 'beijing', cityKey: 'home.nodeBeijing', style: { left: '76%', top: '44%' } },
  { key: 'zhenjiang', cityKey: 'home.nodeZhenjiang', style: { left: '78%', top: '50%' } },
  {
    key: 'shaoxing',
    cityKey: 'home.nodeShaoxing',
    style: { left: '79%', top: '53%' },
    labelStyle: { '--map-node-label-x': '28px' },
  },
  { key: 'guangzhou', cityKey: 'home.nodeGuangzhou', style: { left: '76%', top: '58%' } },
  {
    key: 'hong-kong',
    cityKey: 'home.nodeHongKong',
    style: { left: '77%', top: '61%' },
    labelStyle: { '--map-node-label-x': '28px' },
  },
];

const nodes = computed(() => nodePositions.map((node) => ({
  ...node,
  city: t(node.cityKey),
})));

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

const providerLogoSize = {
  width: 232,
  height: 82,
};

const providerTickerLogos = [
  ...providerLogos.map((provider) => ({ ...provider, isDuplicate: false })),
  ...providerLogos.map((provider) => ({ ...provider, isDuplicate: true })),
];

const clearHeroTypingTimer = () => {
  if (typingTimer) {
    window.clearInterval(typingTimer);
    typingTimer = null;
  }
};

const startHeroTyping = () => {
  clearHeroTypingTimer();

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

// 运行时偏好变化复用唯一计时器，避免切换后并行打字。
const applyMotionPreference = (matches) => {
  prefersReducedMotion.value = matches;
  clearHeroTypingTimer();
  if (matches) {
    typedLine.value = heroTypingText.value;
    return;
  }
  startHeroTyping();
};

const handleMotionPreferenceChange = ({ matches }) => applyMotionPreference(matches);

onMounted(() => {
  if (typeof window.matchMedia !== 'function') {
    startHeroTyping();
    return;
  }
  reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  applyMotionPreference(reducedMotionQuery.matches);
  reducedMotionQuery.addEventListener('change', handleMotionPreferenceChange);
});

watch(locale, () => {
  if (prefersReducedMotion.value) {
    typedLine.value = heroTypingText.value;
    return;
  }
  startHeroTyping();
});

onBeforeUnmount(() => {
  clearHeroTypingTimer();
  reducedMotionQuery?.removeEventListener('change', handleMotionPreferenceChange);
});
</script>

<template>
  <main id="main-content" class="enterprise-page" tabindex="-1">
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
      </div>
      <div class="page-container hero-layout">
        <div class="hero-copy">
          <h1 id="hero-title" class="hero-title" :aria-label="`RELAY-CN ${heroTypingText}`">
            <span class="title-kicker">
              <span class="hero-badge" aria-hidden="true"></span>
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
          <div class="hero-actions">
            <a
              class="hero-action hero-action--primary"
              :href="serviceLinks.console"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="externalLinkLabel(t('home.consoleCta'), t('home.consoleCtaDesc'))"
            >
              {{ t('home.consoleCta') }}
            </a>
            <a
              class="hero-action hero-action--secondary"
              :href="serviceLinks.docs"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="externalLinkLabel(t('home.docsCta'), t('home.docsCtaDesc'))"
            >
              {{ t('home.docsCta') }}
            </a>
          </div>
          <div class="hero-foundation" :aria-label="t('home.foundationSummary')">
            <div class="hero-foundation-item" v-for="item in foundationStats" :key="item.label">
              <span>{{ item.label }}</span>
              <strong :class="{ 'foundation-team-value': item.isTeam }">{{ item.value }}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="metrics-section" :aria-label="t('home.performanceSummary')">
      <div class="page-container metrics-layout">
        <div class="metrics-intro">
          <p class="section-eyebrow">— 02 / {{ t('home.performance') }}</p>
          <h2>{{ t('home.performanceTitle') }}</h2>
          <p>{{ t('home.performanceDesc') }}</p>
        </div>
        <div class="metrics-grid">
          <div class="metric-item" v-for="metric in metrics" :key="metric.label">
            <small>{{ metric.label }}</small>
            <div class="metric-value" :aria-label="`${metric.major}${metric.suffix}${metric.unit}`">
              <div class="metric-number">
                <strong>{{ metric.major }}</strong>
                <sup>{{ metric.suffix }}</sup>
              </div>
              <span class="metric-unit">{{ metric.unit }}</span>
            </div>
            <p class="metric-note">{{ metric.note }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="overflow-hidden bg-[var(--portal-paper)] pt-16 text-[var(--portal-ink)] md:pt-20">
      <div class="provider-heading page-container mb-16 flex max-w-[860px] flex-col items-center text-center md:mb-20">
        <p class="section-eyebrow">— 03 / {{ t('home.partnersEyebrow') }}</p>
        <h2>{{ t('home.partnersTitle') }}</h2>
        <p class="mx-auto mb-0 mt-[7px] max-w-[740px] text-xs leading-[1.62] text-[var(--portal-muted)]">
          {{ t('home.partnersDesc') }}
        </p>
        <button
          v-if="!prefersReducedMotion"
          class="provider-motion-toggle"
          type="button"
          :aria-pressed="isProviderPaused.toString()"
          @click="isProviderPaused = !isProviderPaused"
        >
          {{ t('home.pausePartners') }}
        </button>
      </div>
      <div
        class="provider-ticker"
        :class="{
          'provider-ticker--paused': isProviderPaused,
          'provider-ticker--static': prefersReducedMotion,
        }"
        :aria-label="t('home.partnersLabel')"
      >
        <div class="provider-track">
          <span
            class="provider-logo"
            v-for="(provider, index) in providerTickerLogos"
            :key="`${provider.alt}-${index}`"
            :class="{ 'provider-logo--duplicate': provider.isDuplicate }"
            :aria-hidden="provider.isDuplicate ? 'true' : undefined"
          >
            <img
              :src="provider.src"
              :alt="provider.isDuplicate ? '' : provider.alt"
              :width="providerLogoSize.width"
              :height="providerLogoSize.height"
              loading="lazy"
              decoding="async"
              fetchpriority="low"
            >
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
      </div>

      <div class="page-container capability-grid">
        <article class="capability-card" v-for="item in capabilities" :key="item.title">
          <IconSymbol class="capability-icon" :name="item.icon" size="30" />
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
          <a class="resource-link" v-for="link in resourceLinks" :key="link.title" :href="link.url" target="_blank" rel="noopener noreferrer" :aria-label="externalLinkLabel(link.title, link.desc)">
            <IconSymbol class="resource-icon" :name="link.icon" size="28" />
            <span>
              <strong>{{ link.title }}</strong>
              <small>{{ link.desc }}</small>
            </span>
            <IconSymbol class="resource-open-icon" name="open" size="22" />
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
            <li v-for="node in nodes" :key="node.key">{{ node.city }}</li>
          </ul>
        </div>
        <div class="topology-map" :aria-label="t('home.worldMap')">
          <img :alt="t('home.worldMap')" src="../../assets/image/world-map.svg" loading="lazy" decoding="async" fetchpriority="low">
          <span class="map-node" v-for="node in nodes" :key="`${node.key}-pin`" :style="node.style">
            <span class="map-node-dot" aria-hidden="true"></span>
            <span class="map-node-label" :style="node.labelStyle">{{ node.city }}</span>
          </span>
        </div>
      </div>
    </section>

  </main>

  <Footer></Footer>
</template>
