<template>
  <div id="app">
    <Navbar v-show="($route.name !== undefined && $route.name.startsWith('Index'))"></Navbar>
    <router-view></router-view>
  </div>
</template>

<script setup>
import Navbar from "../components/template/Navbar.vue";
</script>
