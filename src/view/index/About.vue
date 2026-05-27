<script setup>
import Footer from "../../components/template/Footer.vue";

const stats = [
  { value: '2021', label: '成立' },
  { value: '8+', label: '节点' },
  { value: '2亿人次+', label: '累计服务玩家人次' },
];

const principles = [
  {
    title: '玩家优先',
    text: '降低联机门槛，让玩家不必理解复杂网络细节，也能获得更稳定的接入体验。',
  },
  {
    title: '路径清晰',
    text: '围绕服主与社区团队的实际使用路径组织文档、地图站与公开项目，减少不必要的沟通成本。',
  },
  {
    title: '保持开放',
    text: '公开项目、地图站与文档保持可访问，方便玩家、开发者和社区协作者持续了解服务边界。',
  },
];
</script>

<template>
  <main class="subpage">
    <section class="subpage-hero">
      <div class="page-container subpage-hero-grid">
        <div>
          <p class="section-eyebrow">About RELAY-CN</p>
          <h1>为铁锈战争玩家构建稳定的联机服务入口。</h1>
          <p>
            RELAY-CN 聚焦 Rusted Warfare / 铁锈战争游戏服务器服务、RELAY 接入、公开项目与玩家资源连接，让玩家、服主与社区团队以更清晰的路径接入服务。
          </p>
        </div>
        <div class="subpage-panel" aria-label="服务摘要">
          <span>Focus</span>
          <strong>Rusted Warfare Relay</strong>
          <p>服务器服务、RELAY 接入、地图资源与公开项目入口。</p>
        </div>
      </div>
    </section>

    <section class="subpage-metrics" aria-label="RELAY-CN 数据摘要">
      <div class="page-container subpage-metric-grid">
        <div v-for="stat in stats" :key="stat.label">
          <span>{{ stat.value }}</span>
          <p>{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <section class="portal-section">
      <div class="page-container split-heading">
        <div>
          <p class="section-eyebrow">Mission</p>
          <h2>把联机入口做成玩家可以信任的基础设施。</h2>
        </div>
        <p>
          我们通过节点、合作网络、公开文档与资源入口，将铁锈战争联机场景中分散的连接问题收敛为可理解、可进入、可持续维护的服务体系。
        </p>
      </div>
    </section>

    <section class="portal-section portal-section-muted">
      <div class="page-container capability-grid about-principles">
        <article class="capability-card" v-for="item in principles" :key="item.title">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>
  </main>

  <Footer></Footer>
</template>
