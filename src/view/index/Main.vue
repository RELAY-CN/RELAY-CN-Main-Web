<script setup>
import "../../assets/css/main.css"
import Footer from "../../components/template/Footer.vue";
import { ref } from 'vue';

const start = () => {
  window.location.href = 'https://dash.rw.der.kim';
}

const currentLocation = ref('as');
const markers = [
  {
    localCountry: "as",
    data: [
      {style: 'transform:translate(3110px,1520px)', title: '成都'},
      {style: 'transform:translate(3275px,1510px)', title: '镇江'},
      {style: 'transform:translate(3280px,1530px)', title: '绍兴'},
      {style: 'transform:translate(3225px,1430px)', title: '北京'},
      {style: 'transform:translate(3222px,1618px)', title: '广州'},
      {style: 'transform:translate(3222px,1618px)', title: 'Hong Kong'},
    ],
  }
];

function updateLocation(location) {
  currentLocation.value = location;
}
</script>

<template>
  <!-- 头图区：使用.bgimage但保留现代化样式 -->
  <section class="bgimage mb-8">
    <div class="relative z-20 card-modern flex flex-col items-center justify-center w-full max-w-2xl mx-auto text-center bg-white/90 backdrop-blur-sm">
      <h1 class="section-title">连接更紧密</h1>
      <p class="text-desc-modern">我们帮助玩家更好的互联</p>
      <button @click="start" class="btn-modern">立刻开始</button>
    </div>
  </section>

  <!-- 数据节点区现代化重构 -->
  <section class="bg-gray-50/50 py-12 md:py-20">
    <div class="container-lg mx-auto px-4">
      <div class="card-modern">
        <h2 class="section-title mb-8">数据节点</h2>
        
        <!-- 现代化节点切换按钮组 -->
        <div class="flex flex-wrap gap-3 mb-8">
          <button
            v-for="loc in [
              {key:'as',label:'亚洲'},
              {key:'eu',label:'欧洲'},
              {key:'na',label:'北美洲'},
              {key:'oc',label:'大洋洲'}
            ]"
            :key="loc.key"
            :class="[
              'px-6 py-2.5 rounded-full font-medium transition-all duration-200',
              currentLocation === loc.key 
                ? 'bg-blue-600 text-white shadow-lg hover:bg-blue-700' 
                : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600'
            ]"
            @click="updateLocation(loc.key)"
          >
            {{ loc.label }}
          </button>
        </div>

        <!-- 地图区域现代化 -->
        <div class="relative">
          <div id="location-map" class="hidden md:block relative w-full h-[400px] rounded-xl bg-white shadow-sm overflow-hidden" :data-location="currentLocation">
            <img alt="World Map" src="../../assets/image/world-map.svg" class="absolute w-full h-full object-cover opacity-90">
            <div v-for="(markerMap, index) in markers" :key="index">
              <div v-for="marker in markerMap.data" class="marker" :style="marker.style">
                <div class="point" :data-category="markerMap.localCountry" :title="marker.title"></div>
              </div>
            </div>
          </div>

          <!-- 移动端列表现代化 -->
          <div id="location-list" class="block md:hidden mt-6" :data-location="currentLocation">
            <div v-for="(markerMap, index) in markers" :key="index">
              <ul v-show="currentLocation === markerMap.localCountry" class="bg-white rounded-xl shadow-sm divide-y divide-gray-100">
                <li v-for="marker in markerMap.data" class="px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                  {{ marker.title }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="py-5">
    <div class="container-lg py-lg-5">
      <h2 class="text-dark text-headline">网络</h2>
      <p class="mb-0 mt-4 text-black-50 text-desc">通过全球多个合作伙伴进行 24*7 的全天候监控和每日路线优化</p>
      <div class="mt-3 row">
        <div class="col-lg-6 mt-1">
          <h4 class="mb-3 mt-4 text-dark text-headline">巨大的带宽容量</h4>
          <p class="text-black-50">我们的网络架构旨在承受大量流量。我们在每个地点都使用多个提供商，以确保最高的质量和足够的宽带</p></div>
        <div class="col-lg-6 mt-1">
          <h4 class="mb-3 mt-4 text-dark text-headline">本地路由覆盖全球</h4>
          <p class="text-black-50"></p>无论你的网络环境如何, 通过合作伙伴您可以就近连接</div>
        <div class="col-lg-6 mt-1">
          <h4 class="mb-3 mt-4 text-dark text-headline">低延迟 无饱和</h4>
          <p class="text-black-50">用户延迟是我们的核心关注点, 我们通过定期更新来矫正路由</p></div>
        <div class="col-lg-6 mt-1">
          <h4 class="mb-3 mt-4 text-dark text-headline">多个节点</h4>
          <p class="text-black-50">通过合作伙伴的多个节点可以直接连接到全球大多数玩家</p></div>
      </div>
    </div>
  </section>
  <section id="providers" class="bg-light py-5">
    <div class="container-lg ">
      <h2 class="text-dark text-headline">合作伙伴</h2>
      <div class="align-items-center d-flex flex-wrap justify-content-center justify-content-sm-start mt-5 mx-n3">
        <img class="isp" src="../../assets/image/coop/pccw.a8170082.svg" alt="PCCW">
        <img class="isp" src="../../assets/image/coop/ntt.43b79005.svg" alt="NTT Communications">
        <img class="isp" src="../../assets/image/coop/telia.cc774df0.svg" alt="Telia">
        <img class="isp" src="../../assets/image/coop/he.704c85cf.svg" alt="Hurricane Electric">
        <img class="isp" src="../../assets/image/coop/cogent.580d5411.svg" alt="Cogent Communications">
        <img class="isp" src="../../assets/image/coop/ali.02f9c6af.svg" alt="Alibaba Cloud">
        <img class="isp" src="../../assets/image/coop/tx.bc5549b3.svg" alt="Tencent Cloud">
        <img class="isp" src="../../assets/image/coop/hw.931deb9e.svg" alt="Huawei Cloud">
        <img class="isp" src="../../assets/image/coop/ct.81b70eeb.svg" alt="China Telecom">
        <img class="isp" src="../../assets/image/coop/cm.7c2e6087.svg" alt="China Mobile">
        <img class="isp" src="../../assets/image/coop/cu.6c7525cd.svg" alt="China Unicom"></div>
    </div>
  </section>
  <Footer></Footer>
</template>