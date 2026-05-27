<script setup>
import Footer from "../../components/template/Footer.vue";

const stats = [
  { value: '10G+', label: '网络容量规划' },
  { value: '6+', label: '公开节点' },
  { value: '24/7', label: '持续监控' },
  { value: '多线', label: '合作网络' },
];

const principles = [
  {
    title: '面向玩家',
    text: 'RELAY-CN 的核心目标是让铁锈战争玩家更容易获得稳定联机体验，而不是要求每个玩家理解复杂网络细节。',
  },
  {
    title: '面向社区服',
    text: '服务入口、文档和控制台围绕服主与社区团队使用路径组织，让服务器接入和运维更清楚。',
  },
  {
    title: '保持开放',
    text: '公开项目、地图站和加入文档形成可追踪的生态入口，方便玩家与开发者持续协作。',
  },
];
</script>

<template>
  <section class="intro">
    <div class="container-lg">
      <p class="section-eyebrow">About RELAY-CN</p>
      <div class="text-headline text-light">为铁锈战争玩家构建稳定的联机服务入口。</div>
      <div class="mt-4 text-desc text-white-50">
        RELAY-CN 聚焦 Rusted Warfare / 铁锈战争游戏服务器服务、RELAY 接入、公开项目与玩家资源连接。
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
        我们通过节点、合作网络、公开文档与控制台，把铁锈战争联机场景中分散的连接问题收敛为可理解、可进入、可持续维护的服务体系。
      </p>
    </div>
    <div class="page-container about-stat-grid">
      <div class="network-info" v-for="stat in stats" :key="stat.label">
        <div class="text-headline">{{ stat.value }}</div>
        <div class="font-weight-lighter">{{ stat.label }}</div>
      </div>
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

  <Footer></Footer>
</template>
