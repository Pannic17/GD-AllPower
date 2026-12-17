<script setup lang="ts">
import type { Mission } from "../types/narrative";
import { assetUrl, typeNames } from "../data/archive";
import { useDetail } from "../composables/useDetail";
defineProps<{ mission: Mission }>();
const { open } = useDetail();
</script>
<template>
  <button class="mission" @click="open('mission', mission.id)">
    <span class="mission-cover">
      <img
        :src="assetUrl(`mission-thumbs/${mission.id}.webp`)"
        alt=""
        width="384"
        height="216"
        loading="lazy"
        decoding="async"
      />
      <span class="mission-id">{{ mission.id }}</span> </span
    ><span
      ><h3>
        {{ mission.title }}<em>{{ mission.titleEn }}</em>
      </h3>
      <p>{{ mission.summary }}</p>
      <span class="mission-meta"
        >{{ mission.years }} · {{ typeNames[mission.type] }}</span
      ></span
    ><span class="tag" :class="{ red: mission.fiction === 'fictional' }">{{
      mission.fiction === "fictional" ? "虚构剧情" : "历史改编"
    }}</span>
  </button>
</template>
