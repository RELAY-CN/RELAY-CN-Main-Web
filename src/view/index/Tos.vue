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
          <p class="section-eyebrow">{{ t('tos.eyebrow') }}</p>
          <h1>{{ t('tos.title') }}</h1>
          <p>
            {{ t('tos.desc') }}
          </p>
        </div>
        <div class="subpage-panel" role="group" :aria-label="t('tos.panelLabel')" v-reveal="{ delay: 90 }">
          <span>{{ t('tos.panelLabel') }}</span>
          <strong>{{ t('tos.panelValue') }}</strong>
          <p>{{ t('tos.panelText') }}</p>
        </div>
      </div>
    </section>

    <section class="portal-section">
      <div class="page-container terms-layout">
        <aside class="terms-summary" v-reveal>
          <p class="section-eyebrow">{{ t('tos.responsibility') }}</p>
          <h2>{{ t('tos.responsibilityTitle') }}</h2>
          <p>{{ t('tos.responsibilityDesc') }}</p>
        </aside>

        <div class="terms-card" v-reveal="{ delay: 80 }">
          <article>
            <h3>{{ t('tos.userResponsibility') }}</h3>
            <h4>{{ t('tos.accountSecurity') }}</h4>
            <p>{{ t('tos.accountSecurityText1') }}</p>
            <p>{{ t('tos.accountSecurityText2') }}</p>
            <h4>{{ t('tos.compliance') }}</h4>
            <p>{{ t('tos.complianceText') }}</p>
          </article>

          <article>
            <h3>{{ t('tos.restrictions') }}</h3>
            <h4>{{ t('tos.prohibited') }}</h4>
            <p>{{ t('tos.prohibitedText1') }}</p>
            <p>{{ t('tos.prohibitedText2') }}</p>
            <p>{{ t('tos.prohibitedText3') }}</p>
            <h4>{{ t('tos.accountManagement') }}</h4>
            <p>{{ t('tos.accountManagementText') }}</p>
          </article>

          <article>
            <h3>{{ t('tos.privacy') }}</h3>
            <p>{{ t('tos.privacyText') }}</p>
          </article>

          <article>
            <h3>{{ t('tos.termination') }}</h3>
            <h4>{{ t('tos.userTermination') }}</h4>
            <p>{{ t('tos.userTerminationText') }}</p>
            <h4>{{ t('tos.teamTermination') }}</h4>
            <p>{{ t('tos.teamTerminationText') }}</p>
          </article>

          <article>
            <h3>{{ t('tos.disclaimer') }}</h3>
            <p>{{ t('tos.disclaimerText') }}</p>
          </article>

          <article>
            <h3>{{ t('tos.disputes') }}</h3>
            <p>{{ t('tos.disputesText') }}</p>
          </article>
        </div>
      </div>
    </section>
  </main>

  <Footer></Footer>
</template>
