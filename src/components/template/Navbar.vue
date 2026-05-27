<template>
  <nav class="navbar navbar-expand-lg fixed-top navbar-dark" style="background-color: rgb(34,47,63)">
    <div class="container">
      <a class="navbar-brand" href="/">RELAY-CN</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#header-nav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="header-nav" style="">
        <ul class="navbar-nav mr-auto d-flex align-items-center">
          <!-- 单个 <-->
          <div v-for="value in navbarData">
            <li class="nav-item">
              <router-link :to="value.url" class="nav-link active" aria-current="page">{{ value.name }}</router-link>
            </li>
          </div>
          <!-- 多个 <-->
          <div v-for="(value, index) in navbarDatas">
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" id="navbarDropdownMenuLink-{{index}}" role="butto]n" data-bs-toggle="dropdown" aria-expanded="false">{{ value.name }}</a>
              <ul class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink-{{index}}">
                <div v-for="valueC in value.children">
                  <li><router-link :to="valueC.url" class="dropdown-item">{{ valueC.name }}</router-link></li>
                </div>
              </ul>
            </li>
          </div>
        </ul>
        <ul class="navbar-nav d-flex align-items-center">
          <a class="nav-link active" role="button" v-on:click="start">登陆</a>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style>
body {
  padding-top:55px;
}

.mr-auto,
.mx-auto {
  margin-right: auto !important;
}
</style>


<script setup>
import {ref} from "vue";
// import '../assets/MainIndex.css'


const navbarData = ref([
  {
    url: "/About",
    name: "关于我们"
  },
  {
    url: "/FriendlyLinks",
    name: "友情链接"
  }
])

const navbarDatas = ref([
  // {
  //   name: "服务状态",
  //   children: [
  //     {
  //       url: "/Status",
  //       name: "总体 (探针)"
  //     },
  //     {
  //       url: "/Status/RCN",
  //       name: "RELAY-CN"
  //     },
  //     {
  //       url: "/Status/RW-HPS",
  //       name: "RW-HPS"
  //     },
  //   ]
  // },
  {
    name: "条款",
    children: [
      {
        url: "/Tos",
        name: "用户服务条款"
      }
      // {
      //   url: "/404",
      //   name: "隐私政策"
      // }
    ]
  },
])

const start = () => {
  window.location.href = 'https://dash.rw.der.kim';
}
</script>

