<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { factionAtlas, factionPageEntry, factionPath } from "../data/factions";
import FactionDossier from "../components/FactionDossier.vue";

const route = useRoute();
const entry = computed(() => factionPageEntry(String(route.params.id))!);
const index = computed(() =>
  factionAtlas.entries.findIndex((item) => item.id === entry.value.id),
);
const previous = computed(() => factionAtlas.entries[index.value - 1]);
const next = computed(() => factionAtlas.entries[index.value + 1]);
const directoryQuery = computed(() => ({
  q: route.query.q || undefined,
  kind: route.query.kind || undefined,
}));
const directoryLocation = computed(() => ({
  path: "/factions",
  query: directoryQuery.value,
}));
const detailLocation = (id: string) => ({
  path: factionPath(id),
  query: directoryQuery.value,
});
</script>

<template>
  <div
    :key="entry.id"
    class="faction-detail-page"
    :style="{ '--institution-color': entry.color.hex }"
  >
    <nav class="faction-detail-breadcrumb" aria-label="势力档案路径">
      <RouterLink :to="directoryLocation">其他势力目录</RouterLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ entry.name }}</span>
    </nav>
    <p class="eyebrow faction-detail-eyebrow">C2 / FACTION DOSSIER</p>
    <FactionDossier :entry="entry" page-heading />
    <nav class="faction-detail-navigation" aria-label="前后势力档案">
      <RouterLink
        v-if="previous"
        :to="detailLocation(previous.id)"
        class="faction-detail-previous"
      >
        <small>← 上一势力</small><strong>{{ previous.name }}</strong>
      </RouterLink>
      <span v-else class="faction-detail-nav-empty" aria-hidden="true"></span>
      <RouterLink :to="directoryLocation" class="faction-detail-directory"
        >返回其他势力目录</RouterLink
      >
      <RouterLink
        v-if="next"
        :to="detailLocation(next.id)"
        class="faction-detail-next"
      >
        <small>下一势力 →</small><strong>{{ next.name }}</strong>
      </RouterLink>
      <span v-else class="faction-detail-nav-empty" aria-hidden="true"></span>
    </nav>
  </div>
</template>
