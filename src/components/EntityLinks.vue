<script setup lang="ts">
import { characterById, missionById, historyById } from "../data/archive";
import { useDetail, type DetailKind } from "../composables/useDetail";
defineProps<{ ids: string[]; kind: DetailKind }>();
const { open } = useDetail();
function label(kind: DetailKind, id: string) {
  return kind === "character"
    ? characterById(id)?.name
    : kind === "mission"
      ? `${id} · ${missionById(id)?.title}`
      : `${id} · ${historyById(id)?.title}`;
}
</script>
<template>
  <button v-for="id in ids" :key="id" class="linked" @click="open(kind, id)">
    {{ label(kind, id) }}
  </button>
</template>
