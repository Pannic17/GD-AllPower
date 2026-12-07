<script setup lang="ts">
import type { ConceptArt } from "../types/city";
import { assetUrl } from "../data/archive";
import { useConceptGallery } from "../composables/useConceptGallery";
defineProps<{ art: ConceptArt; priority?: boolean; postcard?: boolean }>();
const { open } = useConceptGallery();
</script>
<template>
  <figure class="concept-figure" :class="{ postcard }">
    <button
      class="concept-image"
      :aria-label="`放大概念图：${art.title}`"
      @click="open(art)"
    >
      <img
        :src="assetUrl(art.src)"
        :alt="art.alt"
        :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : 'auto'"
        decoding="async"
        width="1672"
        height="941"
      /><span class="concept-expand" aria-hidden="true">↗</span>
    </button>
    <figcaption>
      <span>{{ art.year }} / {{ art.caption }}</span
      ><small>原创生成概念图</small>
    </figcaption>
  </figure>
</template>
