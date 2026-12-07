<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { archive } from "../data/archive";
const props = defineProps<{ ids?: string[] }>();
const routes = computed(() =>
  archive.routes.filter((r) => !props.ids || props.ids.includes(r.id)),
);
</script>
<template>
  <div class="route-page-grid">
    <RouterLink
      v-for="route in routes"
      :key="route.id"
      class="route-page-card"
      :to="`/routes/${route.id.toLowerCase()}`"
      ><span class="eyebrow"
        >{{ route.id }} / {{ route.missionIds.length }} 个分支任务</span
      >
      <h3>{{ route.title }}</h3>
      <p>{{ route.peak }}</p>
      <span>单独阅读本路线</span></RouterLink
    >
  </div>
</template>
