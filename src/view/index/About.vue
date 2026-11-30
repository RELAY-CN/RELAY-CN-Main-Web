<script setup>
import { computed } from "vue";
import Footer from "../../components/template/Footer.vue";
import { useI18n } from '../../i18n';

const { t } = useI18n();

const stats = computed(() => [
  { value: '2021', label: t('home.founded') },
  { value: '8+', label: t('about.nodes') },
  { value: t('home.servedPlayersValue'), label: t('home.servedPlayers') },
]);

const principles = computed(() => [
  {
    title: t('about.principlePlayer'),
    text: t('about.principlePlayerText'),
  },
  {
    title: t('about.principlePath'),
    text: t('about.principlePathText'),
  },
  {
    title: t('about.principleOpen'),
    text: t('about.principleOpenText'),
  },
]);
</script>

<template>
  <main id="main-content" class="subpage" tabindex="-1">
    <section class="subpage-hero">
      <div class="page-container subpage-hero-grid">
        <div v-reveal>
          <p class="section-eyebrow">{{ t('about.eyebrow') }}</p>
          <h1>{{ t('about.title') }}</h1>
          <p>
            {{ t('about.desc') }}
          </p>
        </div>
        <div class="subpage-panel" :aria-label="t('about.panelLabel')" v-reveal="{ delay: 90 }">
          <span>{{ t('about.panelLabel') }}</span>
          <strong>{{ t('about.panelValue') }}</strong>
          <p>{{ t('about.panelText') }}</p>
        </div>
      </div>
    </section>

    <section class="subpage-metrics" :aria-label="t('about.metricsSummary')">
      <div class="page-container subpage-metric-grid">
        <div v-for="(stat, index) in stats" :key="stat.label" v-reveal="{ delay: index * 80 }">
          <span>{{ stat.value }}</span>
          <p>{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <section class="portal-section">
      <div class="page-container split-heading" v-reveal>
        <div>
          <p class="section-eyebrow">{{ t('about.mission') }}</p>
          <h2>{{ t('about.missionTitle') }}</h2>
        </div>
        <p>
          {{ t('about.missionDesc') }}
        </p>
      </div>
    </section>

    <section class="portal-section portal-section-muted">
      <div class="page-container capability-grid about-principles">
        <article
          class="capability-card"
          v-for="(item, index) in principles"
          :key="item.title"
          v-reveal="{ delay: index * 80 }"
        >
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>
  </main>

  <Footer></Footer>
</template>
