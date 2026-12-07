<script setup lang="ts">
import license from "../../LICENSE?raw";
import { assetUrl } from "../data/archive";
import SectionHeading from "../components/SectionHeading.vue";
</script>
<template>
  <SectionHeading
    eyebrow="COPYRIGHT / 专有许可"
    title="版权与使用限制"
    english="All rights reserved"
    intro="© 2026 Pannic17。公开展示不代表授权复用。"
  /><a class="linked" :href="assetUrl('LICENSE.txt')" download
    >下载完整许可声明</a
  >
  <pre class="license-text">{{ license }}</pre>
  <h2 class="section-head">第三方软件</h2>
  <p>网站使用的第三方软件保留各自许可，项目的专有许可不替代这些许可。</p>
  <a :href="assetUrl('THIRD_PARTY_NOTICES.txt')">查看第三方软件许可声明</a>
</template>
