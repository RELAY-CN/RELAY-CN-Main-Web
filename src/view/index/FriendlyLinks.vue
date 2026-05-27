<script setup>
import Footer from "../../components/template/Footer.vue";
import { ref } from 'vue';

const links = ref([
  {
    name: "Fancy-CN",
    url: "https://fancy.someo.top/",
    desc: "RELAY-幻想天域 (CN)",
  },
  {
    name: "Rank-CN",
    url: "https://xmrank.someo.top/",
    desc: "小明排位 (CN)",
  },
  {
    name: "SimpCloud",
    url: "https://v2.simpcloud.cn/",
    desc: "简幻云",
  },
  {
    name: "RELAY-CN GitHub",
    url: "https://github.com/RELAY-CN",
    desc: "公开项目组织",
  },
  {
    name: "Rusted Warfare Maps",
    url: "https://maps.rw.nebulapause.com",
    desc: "铁锈战争地图站",
  },
  {
    name: "RELAY 加入文档",
    url: "https://www.yuque.com/derdct/relay-cn/join",
    desc: "服务接入说明",
  },
]);

const fallbackIcon = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDJDNi40NzcgMiAyIDYuNDc3IDIgMTJzNC40NzcgMTAgMTAgMTAgMTAtNC40NzcgMTAtMTBTMTcuNTIzIDIgMTIgMnptMCAyYzQuNDE4IDAgOCAzLjU4MiA4IDhzLTMuNTgyIDgtOCA4LTgtMy41ODItOC04IDMuNTgyLTggOC04eiIgZmlsbD0iIzExMTMxOSIvPjwvc3ZnPg==';

const getFavicon = (url) => {
  try {
    const domain = new URL(url).hostname;
    return `https://${domain}/favicon.ico`;
  } catch {
    return fallbackIcon;
  }
};
</script>

<template>
  <section class="intro">
    <div class="container-lg">
      <p class="section-eyebrow">Resources</p>
      <div class="text-headline text-light">生态入口与合作伙伴。</div>
      <div class="mt-4 text-desc text-white-50">
        这里集中展示 RELAY-CN 相关公开资源、玩家地图站和社区合作入口。
      </div>
    </div>
  </section>

  <section class="portal-section">
    <div class="page-container split-heading">
      <div>
        <p class="section-eyebrow">Link Directory</p>
        <h2>从玩家资源到服务接入的统一导航。</h2>
      </div>
      <p>
        友情链接页不只是 Logo 展示，而是把玩家可能需要访问的项目组织、地图资源、服务文档与合作平台集中管理。
      </p>
    </div>

    <div class="page-container link-directory">
      <a class="friend-link" v-for="link in links" :key="link.name" :href="link.url" target="_blank" rel="noopener">
        <img
          :src="getFavicon(link.url)"
          :alt="link.name"
          class="friend-logo"
          @error="e => e.target.src = fallbackIcon"
        >
        <span>
          <strong>{{ link.name }}</strong>
          <small>{{ link.desc }}</small>
        </span>
        <i class="mdi mdi-open-in-new" aria-hidden="true"></i>
      </a>
    </div>
  </section>

  <Footer></Footer>
</template>
