<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import type { Mission } from "../types/narrative";
import { missionGallery } from "../data/gallery";
import { useConceptGallery } from "../composables/useConceptGallery";
import { archive, assetUrl, typeNames } from "../data/archive";
import MissionHistoricalPeople from "./MissionHistoricalPeople.vue";
import EntityLinks from "./EntityLinks.vue";
import { districtsForMission } from "../data/city";
const { open } = useConceptGallery();
const props = withDefaults(
  defineProps<{
    mission: Mission;
    outline?: boolean;
    currentLine?: string;
    anchored?: boolean;
  }>(),
  { anchored: true },
);
const intersections = computed(() =>
  archive.storylines.filter(
    (l) =>
      l.id !== props.currentLine && props.mission.storylineIds.includes(l.id),
  ),
);
const places = computed(() => districtsForMission(props.mission.id));
</script>
<template>
  <article
    :id="anchored === false ? undefined : mission.id"
    class="chapter-mission"
  >
    <header>
      <span class="eyebrow"
        >{{ mission.id }} / {{ typeNames[mission.type] }}</span
      >
      <h2>{{ mission.title }}</h2>
      <div class="sub">{{ mission.titleEn }}</div>
    </header>
    <p class="chapter-summary">{{ mission.summary }}</p>
    <figure class="mission-scene" :class="{ compact: outline }">
      <button
        type="button"
        :aria-label="`放大任务插图：${mission.title}`"
        @click="open(mission.illustration, missionGallery)"
      >
        <img
          :src="assetUrl(mission.illustration.src)"
          :alt="mission.illustration.alt"
          width="1600"
          height="900"
          loading="lazy"
          decoding="async"
        />
      </button>
      <figcaption>{{ mission.illustration.caption }}</figcaption>
    </figure>
    <div v-if="!outline" class="chapter-prose">
      <p v-for="(paragraph, i) in mission.story" :key="i">{{ paragraph }}</p>
      <blockquote class="scene-dialogue">
        <p v-for="(line, i) in mission.dialogue" :key="i">
          <strong>{{ line.speaker }}</strong>：{{ line.text }}
        </p>
      </blockquote>
      <div class="narrative-aftermath">
        <strong>收束：</strong>{{ mission.aftermath }}
      </div>
    </div>
    <dl v-if="!outline" class="facts">
      <dt>游戏年代</dt>
      <dd>{{ mission.years }}</dd>
      <dt>历史原型</dt>
      <dd>
        {{ mission.historicalNote }}<br /><small
          >游戏剧情为虚构或改编；实际年份与历史责任以历史映射说明为准。</small
        >
      </dd>
    </dl>
    <MissionHistoricalPeople :mission="mission" />
    <div class="chapter-links">
      <EntityLinks :ids="mission.characterIds" kind="character" /><EntityLinks
        :ids="mission.historyIds"
        kind="history"
      />
    </div>
    <div v-if="places.length" class="mission-place-links">
      <span>地点阅读 · 含主题关联</span
      ><RouterLink
        v-for="place in places"
        :key="place.id"
        :to="`/districts/${place.slug}`"
        >{{ place.name }}</RouterLink
      ><RouterLink :to="{ path: '/map', query: { district: places[0].slug } }"
        >在地图上阅读 ↗</RouterLink
      >
    </div>
    <div v-if="intersections.length" class="story-intersections">
      <span>同一任务 · 交汇故事线</span
      ><RouterLink
        v-for="line in intersections"
        :key="line.id"
        :to="{ path: `/storylines/${line.slug}`, hash: `#${mission.id}` }"
        >{{ line.title }}</RouterLink
      >
    </div>
  </article>
</template>
