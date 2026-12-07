<script setup lang="ts">
defineProps<{
  eyebrow: string;
  title: string;
  english?: string;
  number?: string;
  intro?: string;
}>();
</script>
<template>
  <div class="eyebrow">{{ eyebrow }}</div>
  <div class="title-row">
    <div>
      <h1>
        {{ title }}<span v-if="english">{{ english }}</span>
      </h1>
      <p v-if="intro" class="intro">{{ intro }}</p>
    </div>
    <div v-if="number" class="archive-no" aria-hidden="true">{{ number }}</div>
  </div>
</template>
