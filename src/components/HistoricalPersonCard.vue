<script setup lang="ts">
import type { HistoricalPerson } from "../types/people";
defineProps<{ person: HistoricalPerson; anchored?: boolean }>();
</script>
<template>
  <article
    :id="anchored ? `real-${person.id}` : undefined"
    class="historical-person-card"
  >
    <p class="eyebrow">真实历史人物 / {{ person.id }}</p>
    <h3>
      {{ person.nameZh }}<span>{{ person.name }}</span>
    </h3>
    <p>{{ person.summary }}</p>
    <p class="historical-boundary">{{ person.boundary }}</p>
    <a
      v-for="source in person.sources"
      :key="source.url"
      :href="source.url"
      target="_blank"
      rel="noopener noreferrer"
      class="historical-source"
      >{{ source.title }} ↗</a
    >
    <slot />
  </article>
</template>
