<script setup lang="ts">
import { RouterLink } from "vue-router";
import SectionHeading from "../components/SectionHeading.vue";
</script>
<template>
  <SectionHeading
    eyebrow="404 / ARCHIVE NOT FOUND"
    title="没有找到这一页"
    english="Page not found"
    intro="地址可能已更改，或所选章节、故事线与路线不存在。"
  /><RouterLink class="linked" to="/chapters">返回逐幕剧情</RouterLink
  ><RouterLink class="linked" to="/storylines">按故事线阅读</RouterLink>
</template>
