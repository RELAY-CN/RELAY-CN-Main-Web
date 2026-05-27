<!--<template>-->
<!--  <h1>Hello App!</h1>-->
<!--  <p>-->
<!--    <strong>Current route path:</strong> {{ $route.fullPath }}-->
<!--  </p>-->
<!--  <nav>-->
<!--    <RouterLink to="/">Go to Home</RouterLink>-->
<!--    <RouterLink to="/C">Go to About</RouterLink>-->
<!--  </nav>-->
<!--  <main>-->
<!--    <RouterView />-->
<!--  </main>-->
<!--</template>-->
<template>
  <div id="app">
    <Main v-show="($route.name !== undefined && $route.name.startsWith('Index'))"></Main>
    <router-view></router-view>
  </div>
</template>

<script setup>
import Main from "../components/template/Navbar.vue";
</script>