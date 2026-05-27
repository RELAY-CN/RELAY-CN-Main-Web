<script setup>
import Footer from "../../components/template/Footer.vue";
</script>

<template>
  <section class="intro">
    <div class="container-lg">
      <div class="text-headline text-light">
        关于我们
      </div>
      <div class="mt-4 text-desc text-white-50">
        我们致力于为玩家带来更好的游戏体验, 使玩家在游戏中获得快乐
      </div>
    </div>
  </section>
  <section class="py-5">
    <div class="container-lg py-lg-5">
      <div class="row">
        <div class="col-lg-6">
          <h2 class="text-dark text-headline">网络</h2>
          <p class="my-4 text-black-50 text-desc"> 通过全球多个合作伙伴进行 24*7 的全天候监控和每日路线优化 </p>
        </div>
        <div class="col-lg-6">
          <div class="mb-n3 row">
            <div class="col-sm-6">
              <div class="mb-3 network-info text-nowrap">
                <div class="text-headline">10 Gbps+</div>
                <div class="font-weight-lighter">网络容量</div>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="mb-3 network-info text-nowrap">
                <div class="text-headline">6+ 供应商</div>
                <div class="font-weight-lighter">合作伙伴</div>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="mb-3 network-info text-nowrap">
                <div class="text-headline">99.99%</div>
                <div class="font-weight-lighter">SLA</div>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="mb-3 network-info text-nowrap">
                <div class="text-headline">8+ 节点</div>
                <div class="font-weight-lighter">数据中心</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="bg-light py-5">
    <div class="container-lg py-lg-5">
      <h2 class="text-dark text-headline">BGP混合网络</h2>
      <p class="mb-0 mt-4 text-black-50 text-desc"> 从任意位置访问互联网 </p>
      <div class="mt-3 row">
        <div class="col-lg-6 mt-1">
          <h4 class="mb-3 mt-4 text-dark text-headline">高速</h4>
          <p class="text-black-50">我们为您的游戏提供高达 10 Gbps 的网络 </p>
        </div>
        <div class="col-lg-6 mt-1">
          <h4 class="mb-3 mt-4 text-dark text-headline">可靠</h4>
          <p class="text-black-50"> 任意时刻均可使用 </p>
        </div>
      </div>
    </div>
  </section>
  <Footer></Footer>
</template>

<style>
.intro {
  background: rgb(54, 75, 100);
  padding: 4rem 0 6rem
}
.intro .text-headline {
  font-size: max(2rem,min(3rem,10vw - 6px))
}
.intro .text-desc {
  color: rgb(54, 75, 100);
  font-size: 1.2rem
}
p:last-child {
  margin-bottom: 0
}
*, :before, :after {
  box-sizing: border-box;
}
</style>