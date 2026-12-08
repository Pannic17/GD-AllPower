<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { storylineArt, storylineArtFor } from "../data/storyline-art";
import ConceptImage from "./ConceptImage.vue";

const props = defineProps<{ storylineId: string }>();
const route = useRoute();
const group = computed(() => storylineArtFor(props.storylineId));
</script>

<template>
  <section
    class="storyline-concepts chapter-concepts"
    :data-storyline-art="storylineId"
    aria-label="本故事线主题概念图"
  >
    <header class="chapter-concept-heading">
      <p class="eyebrow">SCENES ALONG THIS STORY</p>
      <h2>{{ group.title }}</h2>
      <p>{{ storylineArt.note }}</p>
    </header>
    <div class="chapter-concept-grid">
      <article
        v-for="(art, index) in group.artworks"
        :key="art.id"
        :class="{ 'chapter-concept-feature': index === 0 }"
      >
        <ConceptImage :art="art" />
        <div class="chapter-concept-caption">
          <h3>{{ art.title }}</h3>
          <p class="storyline-art-summary">{{ art.summary }}</p>
          <RouterLink
            class="storyline-art-stage"
            :to="{
              path: route.path,
              query: route.query,
              hash: `#${art.stageId}`,
            }"
          >
            阅读相关阶段 · {{ art.missionIds.join(" / ") }} →
          </RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>
