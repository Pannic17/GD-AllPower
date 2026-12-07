<script setup lang="ts">
import { simone } from "../data/simone";
import ConceptImage from "./ConceptImage.vue";
defineProps<{ expanded?: boolean }>();
const scenes = simone.artworks.filter((a) => a.key !== "signature");
</script>
<template>
  <section
    class="simone-gallery"
    :class="{ 'simone-gallery-expanded': expanded }"
    aria-label="Simone的不同生活场景"
  >
    <header>
      <p class="eyebrow">MORE THAN ONE PORTRAIT</p>
      <h2>{{ expanded ? "她的不同侧面" : "同一个人，不止一种样子。" }}</h2>
      <p>街头、社区工作与私人时间。点击图片放大浏览。</p>
    </header>
    <div class="simone-scenes">
      <article v-for="art in scenes" :key="art.id">
        <ConceptImage :art="art" />
        <div class="simone-scene-copy">
          <h3>{{ art.title }}</h3>
          <p v-if="expanded">{{ art.text }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
