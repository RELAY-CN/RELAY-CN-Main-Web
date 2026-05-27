<template>
  <nav class="navbar navbar-expand-lg fixed-top portal-navbar" :class="{ 'portal-navbar-compact': isCompact }">
    <div class="container-lg">
      <router-link class="navbar-brand portal-brand" to="/">
        <span class="brand-mark">RCN</span>
        <span>
          <strong>RELAY-CN</strong>
          <small>Rusted Warfare Service</small>
        </span>
      </router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#header-nav" aria-controls="header-nav" aria-expanded="false" aria-label="展开导航">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="header-nav">
        <ul class="navbar-nav portal-nav-links ms-auto">
          <li class="nav-item" v-for="value in navbarData" :key="value.name">
            <router-link :to="value.url" class="nav-link">{{ value.name }}</router-link>
          </li>
          <li class="nav-item" v-for="value in externalLinks" :key="value.name">
            <a :href="value.url" class="nav-link" target="_blank" rel="noopener">{{ value.name }}</a>
          </li>
          <li class="nav-item dropdown" v-for="(value, index) in navbarDatas" :key="value.name">
            <a class="nav-link dropdown-toggle" href="#" :id="`navbarDropdownMenuLink-${index}`" role="button" data-bs-toggle="dropdown" aria-expanded="false">{{ value.name }}</a>
            <ul class="dropdown-menu dropdown-menu-end" :aria-labelledby="`navbarDropdownMenuLink-${index}`">
              <li v-for="valueC in value.children" :key="valueC.name">
                <router-link :to="valueC.url" class="dropdown-item">{{ valueC.name }}</router-link>
              </li>
              <li v-for="valueC in value.externalChildren" :key="valueC.name">
                <a :href="valueC.url" class="dropdown-item" target="_blank" rel="noopener">{{ valueC.name }}</a>
              </li>
              </ul>
          </li>
        </ul>
        <ul class="navbar-nav portal-nav-actions">
          <li class="nav-item">
            <a class="nav-console" role="button" v-on:click="start">
              <i class="mdi mdi-view-dashboard-outline" aria-hidden="true"></i>
              控制台
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import {onBeforeUnmount, onMounted, ref} from "vue";

const isCompact = ref(false);

const navbarData = ref([
  {
    url: "/",
    name: "首页"
  },
  {
    url: "/About",
    name: "关于我们"
  },
  {
    url: "/FriendlyLinks",
    name: "友情链接"
  }
])

const externalLinks = ref([
  {
    url: "https://maps.rw.nebulapause.com",
    name: "地图站"
  },
  {
    url: "https://github.com/RELAY-CN",
    name: "公开项目"
  }
])

const navbarDatas = ref([
  {
    name: "资源",
    children: [
      {
        url: "/Tos",
        name: "用户服务条款"
      }
    ],
    externalChildren: [
      {
        url: "https://www.yuque.com/derdct/relay-cn/join",
        name: "加入 RELAY 服务"
      }
    ]
  },
])

const start = () => {
  window.location.href = 'https://dash.rw.der.kim';
}

const updateNavbarCompact = () => {
  isCompact.value = window.scrollY > 24;
}

onMounted(() => {
  updateNavbarCompact();
  window.addEventListener('scroll', updateNavbarCompact, { passive: true });
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateNavbarCompact);
})
</script>
