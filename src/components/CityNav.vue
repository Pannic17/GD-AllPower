<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>
<template>
  <nav class="city-navigation" aria-label="城市档案导航">
    <RouterLink to="/city" class="chip" active-class="active"
      >城市介绍</RouterLink
    ><RouterLink to="/districts" class="chip" active-class="active"
      >地区介绍</RouterLink
    ><RouterLink to="/map" class="chip" active-class="active"
      >城市地图</RouterLink
    >
  </nav>
</template>
