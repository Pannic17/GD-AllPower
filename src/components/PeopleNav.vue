<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>
<template>
  <nav class="people-navigation" aria-label="人物档案导航">
    <RouterLink to="/characters" class="chip" active-class="active"
      >人物档案</RouterLink
    >
    <RouterLink to="/relationships" class="chip" active-class="active"
      >人物关系</RouterLink
    >
  </nav>
</template>
