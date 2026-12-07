<script setup lang="ts">
import { RouterLink } from "vue-router";
import type { PlaceMission } from "../types/city";
import { missionById, typeNames } from "../data/archive";
defineProps<{ links: PlaceMission[] }>();
</script>
<template>
  <ul class="place-mission-list">
    <li v-for="link in links" :key="link.missionId">
      <div>
        <RouterLink
          :to="{ path: '/missions', query: { mission: link.missionId } }"
          >{{ link.missionId }} ·
          {{ missionById(link.missionId)?.title }}</RouterLink
        ><span class="tag" :class="{ red: link.kind === 'thematic' }">{{
          link.kind === "explicit" ? "明确地点" : "主题关联"
        }}</span
        ><span class="place-task-kind"
          >{{ typeNames[missionById(link.missionId)!.type]
          }}<template v-if="missionById(link.missionId)?.routeId">
            / 仅{{ missionById(link.missionId)?.routeId }}路线</template
          ></span
        >
      </div>
      <p>{{ link.note }}</p>
    </li>
  </ul>
</template>
