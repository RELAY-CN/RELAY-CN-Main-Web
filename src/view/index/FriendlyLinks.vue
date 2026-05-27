<script setup>
import Footer from "../../components/template/Footer.vue";
import { ref } from 'vue';

const links = ref([
  {
    name: "Fancy-CN",
    url: "https://fancy.someo.top/",
    desc: "RELAY-幻想天域 (CN) "
  },
  {
    name: "Rank-CN",
    url: "https://xmrank.someo.top/",
    desc: "小明排位 (CN)"
  },
  {
    name: "SimpCloud",
    url: "https://v2.simpcloud.cn/",
    desc: "简幻云"
  },
]);

// 获取favicon的几种方式
const getFavicon = (url) => {
  try {
    const domain = new URL(url).hostname;
    // 方案1：直接使用目标网站的favicon
    return `http://${domain}/favicon.ico`;

    // 方案2：使用国内可访问的第三方favicon服务
    //return `https://api.iowen.cn/favicon/${domain}.png`;
  } catch {
    return 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDJDNi40NzcgMiAyIDYuNDc3IDIgMTJzNC40NzcgMTAgMTAgMTAgMTAtNC40NzcgMTAtMTBTMTcuNTIzIDIgMTIgMnptMCAyYzQuNDE4IDAgOCAzLjU4MiA4IDhzLTMuNTgyIDgtOCA4LTgtMy41ODItOC04IDMuNTgyLTggOC04eiIgZmlsbD0iIzU1NSIvPjwvc3ZnPg==';
  }
};
</script>

<template>
  <section class="intro">
    <div class="container-lg">
      <div class="text-headline text-light">
        友情链接
      </div>
      <div class="mt-4 text-desc text-white-50">
        与我们建立合作的优质伙伴，共同为玩家提供更好的服务
      </div>
    </div>
  </section>

  <section class="py-5">
    <div class="container-lg py-lg-5">
      <div class="row">
        <div class="col-lg-6">
          <h2 class="text-dark text-headline">合作伙伴</h2>
          <p class="my-4 text-black-50 text-desc">我们与以下优质平台建立了长期合作关系</p>
        </div>
        <div class="col-lg-6">
          <div class="row">
            <div class="col-sm-6 mb-4" v-for="(link, index) in links" :key="index">
              <a :href="link.url" target="_blank" class="friend-link">
                <div class="p-3 border rounded h-100">
                  <div class="d-flex align-items-center">
                    <img
                        :src="getFavicon(link.url)"
                        :alt="link.name"
                        class="friend-logo mr-3"
                        @error="e => e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDJDNi40NzcgMiAyIDYuNDc3IDIgMTJzNC40NzcgMTAgMTAgMTAgMTAtNC40NzcgMTAtMTBTMTcuNTIzIDIgMTIgMnptMCAyYzQuNDE4IDAgOCAzLjU4MiA4IDhzLTMuNTgyIDgtOCA4LTgtMy41ODItOC04IDMuNTgyLTggOC04eiIgZmlsbD0iIzU1NSIvPjwvc3ZnPg=='"
                    >
                    <div>
                      <div class="text-headline">{{ link.name }}</div>
                      <div class="font-weight-lighter text-muted">{{ link.desc }}</div>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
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
.friend-link {
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s;
}
.friend-link:hover {
  transform: translateY(-5px);
}
.friend-logo {
  width: 40px;
  height: 40px;
  object-fit: contain;
}
p:last-child {
  margin-bottom: 0
}
*, :before, :after {
  box-sizing: border-box;
}
</style>