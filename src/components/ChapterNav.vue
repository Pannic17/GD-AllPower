<script setup lang="ts">
import { RouterLink } from "vue-router";
import { chapters, chapterPath } from "../data/archive";
</script>
<template>
  <nav class="chapter-jump" aria-label="切换篇章">
    <RouterLink
      v-for="chapter in chapters"
      :key="chapter.id"
      class="chip"
      active-class="active"
      :to="chapterPath(chapter.id)"
      >{{ chapter.label }} · {{ chapter.title }}</RouterLink
    >
  </nav>
</template>
