<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import Footer from "../../components/template/Footer.vue";

const dashboardUrl = 'https://dash.rw.der.kim';
const githubUrl = 'https://github.com/RELAY-CN';
const mapsUrl = 'https://maps.rw.nebulapause.com';
const joinGuideUrl = 'https://www.yuque.com/derdct/relay-cn/join';
const heroTypingText = '致力于为玩家提供快速、可靠的连接，赋能无与伦比的游戏体验';
const typedLine = ref('');
let typingTimer = null;

const metrics = [
  { value: '2亿人次+', label: '累计服务玩家人次' },
  { value: '1200万+', label: '累计 UpList 次数' },
  { value: '3000万+', label: '累计房间次数' },
];

const capabilities = [
  {
    icon: 'mdi-server-network',
    title: '游戏服务器服务',
    text: '面向铁锈战争玩家与社区服场景，提供可直接接入的 RELAY 服务入口，降低玩家自行处理网络连接的成本。',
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
  { title: '文档', desc: '查看 RELAY 服务说明、接入方式与使用前准备。', url: joinGuideUrl, icon: 'mdi-book-open-page-variant' },
  { title: '公开项目', desc: '访问 RELAY-CN GitHub，了解公开项目与协作入口。', url: githubUrl, icon: 'mdi-github' },
  { title: '地图站', desc: '进入 Rusted Warfare 地图资源站，连接玩家生态内容。', url: mapsUrl, icon: 'mdi-map-outline' },
];

const nodes = [
  { city: '成都', style: { left: '74%', top: '52%' } },
  { city: '北京', style: { left: '76%', top: '44%' } },
  { city: '镇江', style: { left: '78%', top: '50%' } },
  { city: '绍兴', style: { left: '79%', top: '53%' } },
  { city: '广州', style: { left: '76%', top: '58%' } },
  { city: 'Hong Kong', style: { left: '77%', top: '61%' } },
];

const heroNodes = [
  { city: '成都', style: { left: '14%', top: '68%' } },
  { city: '北京', style: { left: '30%', top: '38%' } },
  { city: '镇江', style: { left: '52%', top: '54%' } },
  { city: '绍兴', style: { left: '66%', top: '46%' } },
  { city: '广州', style: { left: '76%', top: '72%' } },
  { city: 'Hong Kong', style: { left: '88%', top: '61%' } },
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
const documentItems = [
  { label: 'Documentation', text: '查看文档', href: joinGuideUrl },
  { label: 'Join Guide', text: '接入准备', href: joinGuideUrl },
  { label: 'Maps', text: '地图站', href: mapsUrl },
  { label: 'GitHub', text: '公开项目', href: githubUrl },
];
const documentTickerItems = [...documentItems, ...documentItems, ...documentItems, ...documentItems];

const startHeroTyping = () => {
  typedLine.value = '';
  let index = 0;
  typingTimer = window.setInterval(() => {
    index += 1;
    typedLine.value = heroTypingText.slice(0, index);
    if (index >= heroTypingText.length) {
      window.clearInterval(typingTimer);
      typingTimer = null;
    }
  }, 48);
};

onMounted(() => {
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
            <span class="title-kicker">GLOBAL CONNECTIVITY</span>
            <span class="title-main">RELAY-CN</span>
            <span class="typing-text">
              {{ typedLine }}
              <span class="typing-caret" aria-hidden="true"></span>
            </span>
          </h1>
          <p class="hero-lead">
            面向铁锈战争玩家、服主与社区团队，整合 RELAY 接入、服务器服务、公开项目、地图资源与文档入口，让玩家更稳定地抵达每一局对战。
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

        <aside class="hero-visual" aria-label="RELAY-CN 节点接入示意">
          <div class="visual-head">
            <span>RELAY-CN</span>
            <strong>NebulaPause.Group</strong>
          </div>
          <div class="visual-network">
            <span class="visual-line visual-line-a"></span>
            <span class="visual-line visual-line-b"></span>
            <span class="visual-line visual-line-c"></span>
            <span class="visual-hub">RCN</span>
            <span class="visual-node" v-for="node in heroNodes" :key="`hero-${node.city}`" :style="node.style">
              {{ node.city }}
            </span>
          </div>
          <div class="visual-foot">
            <span>Rusted Warfare Relay</span>
            <strong>8+ Nodes</strong>
          </div>
        </aside>
      </div>
    </section>

    <section class="document-strip" aria-label="文档入口">
      <div class="document-track">
        <a class="document-item" v-for="(item, index) in documentTickerItems" :key="`${item.label}-${index}`" :href="item.href" target="_blank" rel="noopener">
          <span>{{ item.label }}</span>
          <strong>{{ item.text }}</strong>
          <em>→</em>
        </a>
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
          <p class="section-eyebrow">Service</p>
          <h2>为铁锈战争联机体验提供连接基础。</h2>
        </div>
        <p>
          RELAY-CN 将服务器服务、RELAY 接入、地图资源与公开项目组织到统一入口，减少玩家在网络、文档和资源之间来回查找的成本。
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
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div class="ops-preview-grid">
            <span>Low Latency</span>
            <span>Public Projects</span>
            <span>Maps</span>
            <span>Docs</span>
          </div>
        </div>
        <div class="resource-copy">
          <p class="section-eyebrow">Service Entry</p>
          <h2>公开项目、地图站与文档集中呈现。</h2>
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
          <h2>节点覆盖是服务可信度，不是页面装饰。</h2>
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

    <section class="portal-section partner-section">
      <div class="page-container partner-heading">
        <h2>合作伙伴 · 上游 · 设施供应商</h2>
        <p>
          RELAY-CN 依托上游网络、云服务与基础设施供应商扩展接入能力，帮助不同地区和网络环境下的玩家获得更稳定的连接路径。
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

  </main>

  <Footer></Footer>
</template>
