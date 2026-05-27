<script setup>
import Footer from "../../components/template/Footer.vue";
</script>

<template>
  <section class="intro">
    <div class="container-lg">
      <p class="section-eyebrow">Terms of Service</p>
      <div class="text-headline text-light">用户服务条款（TOS）</div>
      <div class="mt-4 text-desc text-white-50">
        欢迎使用 RELAY-CN 服务。本服务面向铁锈战争玩家与社区团队，旨在提供更稳定的游戏服务器服务与 RELAY 接入体验。
      </div>
    </div>
  </section>

  <section class="portal-section">
    <div class="page-container terms-layout">
      <aside class="terms-summary">
        <p class="section-eyebrow">Policy</p>
        <h2>使用服务前，请确认责任边界。</h2>
        <p>条款保留原有责任、限制、隐私、终止、免责与争议解决结构，视觉上统一为门户式阅读体验。</p>
      </aside>

      <div class="terms-card">
        <article>
          <h3>用户责任</h3>
          <h4>注册和账户安全</h4>
          <p>用户在使用免费服务前无需注册一个账户。但您需要对当前 IP 进行的所有活动承担全部责任。</p>
          <p>用户在使用付费服务前需要注册一个账户。用户应确保所提供的注册信息真实、准确、完整。用户有责任保管好自己的账户信息，并对通过该账户进行的所有活动承担全部责任。</p>
          <h4>遵守法律法规</h4>
          <p>用户在使用本服务时，必须遵守所有适用的法律法规。</p>
        </article>

        <article>
          <h3>使用限制</h3>
          <h4>禁止行为</h4>
          <p>用户不得使用服务进行任何违法、欺诈、侵权行为。</p>
          <p>禁止发布、传播任何淫秽、暴力、种族歧视、诽谤等不当内容。</p>
          <p>禁止滥用服务，包括但不限于滥发广告、垃圾信息、恶意骚扰其他用户以及滥用游戏内的漏洞或系统。</p>
          <h4>账号管理</h4>
          <p>用户不得出售、转让或出租其账户。每个用户仅允许注册一个账户。发现多账号行为将会采取相应的惩罚措施。</p>
        </article>

        <article>
          <h3>隐私政策</h3>
          <p>我们非常重视用户的隐私。有关用户信息的收集、使用和保护详情，请参阅我们的 <router-link to="/404">隐私政策链接</router-link>。</p>
        </article>

        <article>
          <h3>终止条款</h3>
          <h4>用户终止</h4>
          <p>用户可以随时停止使用本服务，并可以联系客户支持申请注销账户。</p>
          <h4>服务终止</h4>
          <p>如果用户违反本服务条款，团队有权在不事先通知的情况下终止或限制用户的账户使用权。</p>
        </article>

        <article>
          <h3>免责条款</h3>
          <p>本服务按“现状”提供，团队不对其持续性、准确性、及时性做任何保证。对于因用户使用服务或无法使用服务而导致的任何间接、偶然、特殊或后果性损害，团队不承担责任。</p>
        </article>

        <article>
          <h3>争议解决</h3>
          <p>本服务条款受 <strong>中华人民共和国大陆</strong> 法律管辖。</p>
        </article>
      </div>
    </div>
  </section>

  <Footer></Footer>
</template>
