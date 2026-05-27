<script setup>
import Footer from "../../components/template/Footer.vue";

const dashboardUrl = 'https://dash.rw.der.kim';
const githubUrl = 'https://github.com/RELAY-CN';
const mapsUrl = 'https://maps.rw.nebulapause.com';
const joinGuideUrl = 'https://www.yuque.com/derdct/relay-cn/join';

const metrics = [
  { value: '6+', label: '公开接入节点' },
  { value: '24/7', label: '持续运行监控' },
  { value: '10G+', label: '网络容量规划' },
  { value: '多线', label: '合作网络接入' },
];

const capabilities = [
  {
    icon: 'mdi-server-network',
    title: '游戏服务器服务',
    text: '围绕铁锈战争玩家与社区服场景，提供可直接接入的 RELAY 服务入口，降低玩家自行处理网络连接的成本。',
  },
  {
    icon: 'mdi-router-network',
    title: '低延迟互联',
    text: '通过多节点与合作网络承接跨区域连接需求，让玩家更接近稳定、可预期的联机体验。',
  },
  {
    icon: 'mdi-github',
    title: '公开项目生态',
    text: '核心项目与社区能力保持公开入口，方便玩家、服主和开发者了解 RELAY-CN 的服务边界。',
  },
  {
    icon: 'mdi-map-search-outline',
    title: '地图与资源入口',
    text: '连接地图站、文档和控制台，形成从发现资源到加入服务的完整玩家路径。',
  },
];

const serviceLinks = [
  { title: 'RELAY 服务加入文档', desc: '查看接入方式、服务说明与使用前准备。', url: joinGuideUrl, icon: 'mdi-book-open-page-variant' },
  { title: '公开项目组织', desc: '访问 RELAY-CN GitHub，了解公开项目与协作入口。', url: githubUrl, icon: 'mdi-github' },
  { title: '铁锈战争地图站', desc: '进入 Rusted Warfare 地图资源站，连接玩家生态内容。', url: mapsUrl, icon: 'mdi-map-outline' },
];

const nodes = [
  { city: '成都', style: { left: '74%', top: '52%' } },
  { city: '北京', style: { left: '76%', top: '44%' } },
  { city: '镇江', style: { left: '78%', top: '50%' } },
  { city: '绍兴', style: { left: '79%', top: '53%' } },
  { city: '广州', style: { left: '76%', top: '58%' } },
  { city: 'Hong Kong', style: { left: '77%', top: '61%' } },
];

const faqs = [
  {
    question: 'RELAY-CN 主要提供什么？',
    answer: '面向 Rusted Warfare / 铁锈战争玩家和社区服，提供服务器服务、RELAY 接入与相关网络资源入口。',
  },
  {
    question: '玩家应该从哪里开始？',
    answer: '优先阅读加入文档，确认接入方式后进入控制台；地图资源可以从地图站单独访问。',
  },
  {
    question: '公开项目在哪里？',
    answer: '公开项目集中在 RELAY-CN GitHub 组织中，适合开发者、服主和社区协作者查看。',
  },
];
</script>

<template>
  <main class="enterprise-page">
    <section class="portal-hero" aria-labelledby="hero-title">
      <div class="hero-backdrop"></div>
      <div class="page-container hero-layout">
        <div class="hero-copy">
          <p class="section-eyebrow">RELAY-CN / Rusted Warfare Server Service</p>
          <h1 id="hero-title">RELAY-CN 铁锈战争服务器服务门户</h1>
          <p class="hero-lead">
            为铁锈战争玩家、社区服与联机团队提供稳定的 RELAY 接入、服务器服务与资源入口。把连接、地图、公开项目和加入路径集中到一个清晰的商业门户。
          </p>
          <div class="hero-actions" aria-label="主要入口">
            <a class="enterprise-button enterprise-button-primary" :href="joinGuideUrl" target="_blank" rel="noopener">
              <i class="mdi mdi-rocket-launch-outline" aria-hidden="true"></i>
              加入 RELAY 服务
            </a>
            <a class="enterprise-button enterprise-button-secondary" :href="dashboardUrl">
              <i class="mdi mdi-view-dashboard-outline" aria-hidden="true"></i>
              进入控制台
            </a>
          </div>
        </div>

        <aside class="hero-brief" aria-label="服务摘要">
          <div class="brief-row">
            <span>Service</span>
            <strong>Rusted Warfare Relay</strong>
          </div>
          <div class="brief-row">
            <span>Audience</span>
            <strong>玩家 / 服主 / 社区团队</strong>
          </div>
          <div class="brief-row">
            <span>Resources</span>
            <strong>GitHub / Maps / Docs</strong>
          </div>
        </aside>
      </div>
    </section>

    <section class="metric-strip" aria-label="运营能力摘要">
      <div class="page-container metric-grid">
        <div class="metric-item" v-for="metric in metrics" :key="metric.label">
          <span>{{ metric.value }}</span>
          <p>{{ metric.label }}</p>
        </div>
      </div>
    </section>

    <section class="portal-section">
      <div class="page-container split-heading">
        <div>
          <p class="section-eyebrow">Core Service</p>
          <h2>从“介绍站”升级为玩家服务门户。</h2>
        </div>
        <p>
          首页不再只展示背景图和节点列表，而是先说明 RELAY-CN 的服务对象、服务价值和资源入口，再用节点与合作网络作为可信证据。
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
          <p class="section-eyebrow">Service Entry</p>
          <h2>公开项目、地图站与加入文档集中呈现。</h2>
          <p>
            玩家需要的不是分散链接，而是一条清楚的路径：了解公开项目，查看地图资源，最后按文档加入 RELAY 服务。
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
          <p class="section-eyebrow">Network Coverage</p>
          <h2>节点覆盖作为服务可信度，而不是页面装饰。</h2>
          <p>
            当前公开节点集中在亚洲区域，适合围绕玩家接入、社区服互联和跨网连接做更清楚的服务说明。
          </p>
          <ul class="node-list">
            <li v-for="node in nodes" :key="node.city">{{ node.city }}</li>
          </ul>
        </div>
        <div class="topology-map" aria-label="节点覆盖示意图">
          <img alt="World Map" src="../../assets/image/world-map.svg">
          <span class="map-node" v-for="node in nodes" :key="`${node.city}-pin`" :style="node.style">
            <span></span>
            {{ node.city }}
          </span>
        </div>
      </div>
    </section>

    <section class="portal-section portal-section-dark">
      <div class="page-container partner-layout">
        <div>
          <p class="section-eyebrow">Network Partners</p>
          <h2>用合作网络为稳定联机背书。</h2>
          <p>
            RELAY-CN 通过多个网络与云服务合作伙伴扩展连接能力，让玩家在不同网络环境下有更可预期的接入路径。
          </p>
        </div>
        <div class="provider-wall" aria-label="合作伙伴">
          <img src="../../assets/image/coop/pccw.a8170082.svg" alt="PCCW">
          <img src="../../assets/image/coop/ntt.43b79005.svg" alt="NTT Communications">
          <img src="../../assets/image/coop/telia.cc774df0.svg" alt="Telia">
          <img src="../../assets/image/coop/he.704c85cf.svg" alt="Hurricane Electric">
          <img src="../../assets/image/coop/cogent.580d5411.svg" alt="Cogent Communications">
          <img src="../../assets/image/coop/ali.02f9c6af.svg" alt="Alibaba Cloud">
          <img src="../../assets/image/coop/tx.bc5549b3.svg" alt="Tencent Cloud">
          <img src="../../assets/image/coop/hw.931deb9e.svg" alt="Huawei Cloud">
          <img src="../../assets/image/coop/ct.81b70eeb.svg" alt="China Telecom">
          <img src="../../assets/image/coop/cm.7c2e6087.svg" alt="China Mobile">
          <img src="../../assets/image/coop/cu.6c7525cd.svg" alt="China Unicom">
        </div>
      </div>
    </section>

    <section class="portal-section">
      <div class="page-container faq-layout">
        <div>
          <p class="section-eyebrow">FAQ</p>
          <h2>玩家进入前最需要确认的问题。</h2>
        </div>
        <div class="faq-list">
          <article class="faq-item" v-for="item in faqs" :key="item.question">
            <h3>{{ item.question }}</h3>
            <p>{{ item.answer }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="final-cta">
      <div class="page-container final-cta-layout">
        <div>
          <p class="section-eyebrow">Start Now</p>
          <h2>准备接入 RELAY-CN 服务？</h2>
          <p>先阅读加入文档，确认服务说明，再进入控制台完成后续操作。</p>
        </div>
        <div class="hero-actions">
          <a class="enterprise-button enterprise-button-primary" :href="joinGuideUrl" target="_blank" rel="noopener">
            <i class="mdi mdi-book-arrow-right-outline" aria-hidden="true"></i>
            查看加入文档
          </a>
          <a class="enterprise-button enterprise-button-secondary" :href="githubUrl" target="_blank" rel="noopener">
            <i class="mdi mdi-github" aria-hidden="true"></i>
            公开项目
          </a>
        </div>
      </div>
    </section>
  </main>

  <Footer></Footer>
</template>
