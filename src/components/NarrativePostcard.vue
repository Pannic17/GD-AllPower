<script setup lang="ts">
import { RouterLink } from "vue-router";
import type { ConceptArt } from "../types/city";
import { assetUrl } from "../data/archive";

defineProps<{
  to: string;
  art: ConceptArt;
  number: string;
  label: string;
  title: string;
  subtitle: string;
  summary: string;
  cta: string;
  index: number;
}>();
</script>
<template>
  <RouterLink
    :to="to"
    class="narrative-postcard"
    :class="{ 'postcard-reversed': index % 2 === 1 }"
    :aria-label="`阅读${title}：${subtitle}`"
  >
    <span class="postcard-media">
      <span class="postcard-photo">
        <img
          :src="assetUrl(art.src)"
          :alt="art.alt"
          :loading="index === 0 ? 'eager' : 'lazy'"
          decoding="async"
          width="1600"
          height="900"
        />
      </span>
    </span>
    <div class="postcard-copy">
      <div class="postcard-meta">
        <span class="postcard-number">{{ number }}</span>
        <span class="eyebrow">{{ label }}</span>
      </div>
      <h2 class="postcard-title">{{ title }}</h2>
      <h3 class="postcard-subtitle">{{ subtitle }}</h3>
      <p class="postcard-summary">{{ summary }}</p>
      <slot />
      <span class="postcard-read"
        >{{ cta }} <span aria-hidden="true">↗</span></span
      >
    </div>
  </RouterLink>
</template>
