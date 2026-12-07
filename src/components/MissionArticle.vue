<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import type { Mission } from "../types/narrative";
import { archive, typeNames } from "../data/archive";
import EntityLinks from "./EntityLinks.vue";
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
    <div v-if="!outline" class="chapter-prose">
      <p v-for="(paragraph, i) in mission.story" :key="i">{{ paragraph }}</p>
      <blockquote class="scene-dialogue">
        <p v-for="(line, i) in mission.dialogue" :key="i">
          <strong>{{ line.speaker }}</strong
          >：{{ line.text }}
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
    <div class="chapter-links">
      <EntityLinks :ids="mission.characterIds" kind="character" /><EntityLinks
        :ids="mission.historyIds"
        kind="history"
      />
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
