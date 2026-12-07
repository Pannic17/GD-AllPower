<script setup lang="ts">
import type { ConceptArt } from "../types/city";
import { assetUrl } from "../data/archive";
import { useConceptGallery } from "../composables/useConceptGallery";
defineProps<{
  art: ConceptArt;
  eyebrow: string;
  title: string;
  english: string;
  intro: string;
}>();
const { open } = useConceptGallery();
</script>
<template>
  <header class="place-hero">
    <img
      class="place-hero-image"
      :src="assetUrl(art.src)"
      :alt="art.alt"
      fetchpriority="high"
      decoding="async"
      width="1672"
      height="941"
    />
    <div class="place-hero-shade" />
    <div class="place-hero-copy">
      <p class="place-kicker">{{ eyebrow }}</p>
      <h1>
        <span class="place-title-en" lang="en">{{ english }}</span
        ><span class="place-title-zh">{{ title }}</span>
      </h1>
      <p class="place-hero-intro">{{ intro }}</p>
      <div class="place-hero-actions"><slot /></div>
    </div>
    <button
      class="hero-image-open"
      :aria-label="`放大概念图：${art.title}`"
      @click="open(art)"
    >
      查看概念图 ↗</button
    ><span class="place-hero-credit"
      >{{ art.year }} · 原创生成概念图 / 空间草案</span
    >
  </header>
</template>
