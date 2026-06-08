<script setup>
import { useI18n } from '../../i18n';

const { t } = useI18n();
</script>

<template>
  <main id="main-content" class="not-found" tabindex="-1" aria-labelledby="not-found-title">
    <section class="not-found-content" aria-describedby="not-found-desc">
      <p class="section-eyebrow">{{ t('notFound.eyebrow') }}</p>
      <h1 id="not-found-title">404</h1>
      <p class="not-found-title">{{ t('notFound.title') }}</p>
      <p id="not-found-desc" class="not-found-desc">{{ t('notFound.desc') }}</p>
      <router-link class="not-found-home" to="/">{{ t('notFound.home') }}</router-link>
    </section>
  </main>
</template>

<style scoped>
.not-found {
  display: grid;
  min-height: calc(100vh - 68px);
  place-items: center;
  padding: clamp(48px, 11vw, 112px) 16px;
  background: var(--portal-paper);
  color: var(--portal-ink);
}

.not-found-content {
  width: min(100%, 720px);
  border-top: 1px solid var(--portal-line);
  border-bottom: 1px solid var(--portal-line);
  padding: clamp(34px, 8vw, 68px) 0;
}

.not-found h1 {
  margin: 0;
  color: var(--portal-blue);
  font-size: clamp(72px, 17vw, 148px);
  font-weight: 900;
  letter-spacing: 0;
  line-height: 0.88;
}

.not-found-title {
  max-width: 620px;
  margin: 24px 0 0;
  color: var(--portal-ink);
  font-size: clamp(26px, 6vw, 44px);
  font-weight: 900;
  letter-spacing: 0;
  line-height: 1.1;
}

.not-found-desc {
  max-width: 560px;
  margin: 16px 0 0;
  color: var(--portal-muted);
  font-size: 16px;
  line-height: 1.85;
}

.not-found-home {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: 28px;
  border-bottom: 2px solid var(--portal-blue);
  color: var(--portal-blue);
  font-size: 14px;
  font-weight: 900;
}

.not-found-home:hover {
  color: var(--portal-blue);
}

@media (max-width: 640px) {
  .not-found {
    place-items: start;
    padding-top: 44px;
  }
}
</style>
