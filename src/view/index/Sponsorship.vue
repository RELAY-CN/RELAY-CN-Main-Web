<script setup>
import Footer from "../../components/template/Footer.vue";
import { useI18n } from '../../i18n';

const { t } = useI18n();
</script>

<template>
  <main id="main-content" class="subpage" tabindex="-1">
    <section class="subpage-hero">
      <div class="page-container subpage-hero-grid">
        <div v-reveal>
          <p class="section-eyebrow">{{ t('sponsorship.eyebrow') }}</p>
          <h1>{{ t('sponsorship.title') }}</h1>
          <p>
            {{ t('sponsorship.desc') }}
          </p>
        </div>
        <div class="subpage-panel" :aria-label="t('sponsorship.panelLabel')" v-reveal="{ delay: 90 }">
          <span>{{ t('sponsorship.panelLabel') }}</span>
          <strong>{{ t('sponsorship.panelValue') }}</strong>
          <p>{{ t('sponsorship.panelText') }}</p>
        </div>
      </div>
    </section>

    <section class="portal-section">
      <div class="page-container terms-layout">
        <aside class="terms-summary" v-reveal>
          <p class="section-eyebrow">{{ t('sponsorship.commitment') }}</p>
          <h2>{{ t('sponsorship.commitmentTitle') }}</h2>
          <p>{{ t('sponsorship.commitmentDesc') }}</p>
        </aside>

        <div class="terms-card" v-reveal="{ delay: 80 }">
          <article>
            <h3>{{ t('sponsorship.coverageTitle') }}</h3>
            <p>{{ t('sponsorship.coverageText1') }}</p>
            <p>{{ t('sponsorship.coverageText2') }}</p>
          </article>

          <article>
            <h3>{{ t('sponsorship.autonomyTitle') }}</h3>
            <p>{{ t('sponsorship.autonomyText1') }}</p>
            <p>{{ t('sponsorship.autonomyText2') }}</p>
          </article>

          <article>
            <h3>{{ t('sponsorship.transparencyTitle') }}</h3>
            <p>{{ t('sponsorship.transparencyText') }}</p>
          </article>

          <article>
            <h3>{{ t('sponsorship.disclaimerTitle') }}</h3>
            <p>{{ t('sponsorship.disclaimerText') }}</p>
          </article>
        </div>
      </div>
    </section>
  </main>

  <Footer></Footer>
</template>
