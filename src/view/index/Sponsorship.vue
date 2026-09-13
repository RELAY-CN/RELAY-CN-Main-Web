<script setup>
import Footer from "../../components/template/Footer.vue";
import { useI18n } from '../../i18n';

const { t } = useI18n();
</script>

<template>
  <main id="main-content" class="subpage" tabindex="-1">
    <section class="subpage-hero">
      <div class="page-container subpage-hero-grid">
        <div>
          <p class="section-eyebrow">{{ t('sponsorship.eyebrow') }}</p>
          <h1>{{ t('sponsorship.title') }}</h1>
          <p>
            {{ t('sponsorship.desc') }}
          </p>
        </div>
        <div class="subpage-panel" :aria-label="t('sponsorship.panelLabel')">
          <span>{{ t('sponsorship.panelLabel') }}</span>
          <strong>Community Support</strong>
          <p>{{ t('sponsorship.panelText') }}</p>
        </div>
      </div>
    </section>

    <section class="portal-section">
      <div class="page-container split-heading">
        <div>
          <p class="section-eyebrow">{{ t('sponsorship.commitment') }}</p>
          <h2>{{ t('sponsorship.commitmentTitle') }}</h2>
        </div>
        <p>
          {{ t('sponsorship.commitmentDesc') }}
        </p>
      </div>
    </section>

    <section class="portal-section portal-section-muted">
      <div class="page-container terms-layout">
        <aside class="terms-summary">
          <p class="section-eyebrow">{{ t('sponsorship.principles') }}</p>
          <h2>{{ t('sponsorship.principlesTitle') }}</h2>
          <p>{{ t('sponsorship.principlesDesc') }}</p>
        </aside>

        <div class="terms-card">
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
            <p class="text-[13px] leading-[1.8] text-[var(--portal-muted)]">{{ t('sponsorship.disclaimerText') }}</p>
          </article>
        </div>
      </div>
    </section>
  </main>

  <Footer></Footer>
</template>
