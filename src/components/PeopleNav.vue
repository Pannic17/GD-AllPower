<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>
<template>
  <nav class="people-navigation" aria-label="人物档案导航">
    <RouterLink to="/protagonist" class="chip" active-class="active"
      >B1 主角介绍</RouterLink
    ><RouterLink to="/characters" class="chip" active-class="active"
      >B2 角色档案</RouterLink
    >
  </nav>
</template>
