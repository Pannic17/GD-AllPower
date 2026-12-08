<script setup lang="ts">
import { computed } from "vue";
import { chapterArt, chapterArtFor } from "../data/chapter-art";
import { finalRouteById } from "../data/archive";
import type { ChapterArtwork } from "../types/chapter-art";
import ConceptImage from "./ConceptImage.vue";
const props = defineProps<{
  chapterId: string;
  routes?: boolean;
  routeId?: string;
}>();
const emit = defineEmits<{ selectRoute: [id: string] }>();
const group = computed(() => chapterArtFor(props.chapterId));
const artworks = computed(() =>
  group.value.artworks.filter((art) =>
    props.routes
      ? !!art.routeId && (!props.routeId || art.routeId === props.routeId)
      : !art.routeId,
  ),
);
function choose(art: ChapterArtwork) {
  if (art.routeId) emit("selectRoute", art.routeId);
}
</script>
<template>
  <section
    class="chapter-concepts"
    :class="{
      'chapter-concepts-routes': routes,
      'chapter-concepts-selected': routes && routeId,
    }"
    :data-chapter-art="chapterId"
    :aria-label="routes ? '终章路线概念图' : '本幕主题概念图'"
  >
    <header class="chapter-concept-heading">
      <p class="eyebrow">
        {{ routes ? "FIVE POSSIBLE PATHS" : "SCENES FROM THIS CHAPTER" }}
      </p>
      <h2>
        {{
          routes
            ? routeId
              ? finalRouteById(routeId)?.title
              : "五条互斥的道路"
            : group.title
        }}
      </h2>
      <p>
        {{ routes ? "以下画面分别对应不同终章，路线互斥。" : chapterArt.note }}
      </p>
    </header>
    <div class="chapter-concept-grid">
      <article
        v-for="(art, index) in artworks"
        :key="art.id"
        :data-route-art="art.routeId"
        :class="{ 'chapter-concept-feature': !routes && index === 0 }"
      >
        <ConceptImage :art="art" />
        <div class="chapter-concept-caption">
          <h3>{{ art.title }}</h3>
          <button
            v-if="routes"
            class="chapter-concept-route"
            :aria-pressed="routeId === art.routeId"
            @click="choose(art)"
          >
            在分支图中阅读 {{ art.routeId }} →
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
