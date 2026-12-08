<script setup lang="ts">
import { RouterLink, useRoute } from "vue-router";
import type { FactionEntry } from "../types/factions";
import { characterById } from "../data/archive";
import { characterPath, historicalById } from "../data/people";
import EntityLinks from "./EntityLinks.vue";
defineProps<{ entry: FactionEntry }>();
const route = useRoute();
</script>
<template>
  <section
    v-if="entry.history.sections.length"
    :id="'history-' + entry.id"
    class="faction-history"
  >
    <header>
      <p class="eyebrow">HISTORY INTO FICTION</p>
      <h3>历史背景与游戏设定的联系</h3>
      <p>{{ entry.history.intro }}</p>
    </header>
    <article
      v-for="(topic, index) in entry.history.sections"
      :key="topic.title"
      class="faction-history-topic faction-note"
      data-scroll-scene
    >
      <header>
        <span>{{ String(index + 1).padStart(2, "0") }}</span>
        <div>
          <p>{{ topic.years }}</p>
          <h4>{{ topic.title }}</h4>
        </div>
      </header>
      <div class="faction-history-comparison">
        <section>
          <h5>真实历史</h5>
          <p>{{ topic.realWorld }}</p>
          <div class="faction-history-real-people">
            <RouterLink
              v-for="id in topic.historicalPersonIds"
              :key="id"
              :to="{ path: '/history', hash: '#real-' + id }"
              >{{ historicalById(id)?.nameZh }} · 历史人物 ↗</RouterLink
            >
          </div>
        </section>
        <section>
          <h5>游戏中的联系</h5>
          <p>{{ topic.adaptation }}</p>
          <div class="faction-history-game-people">
            <RouterLink
              v-for="id in topic.characterIds"
              :key="id"
              :to="characterPath(id)"
              >{{ characterById(id)?.name }} ↗</RouterLink
            >
          </div>
          <div class="faction-history-missions">
            <EntityLinks :ids="topic.missionIds" kind="mission" />
          </div>
        </section>
      </div>
      <div class="faction-history-sources">
        <span>本节资料</span
        ><a
          v-for="source in entry.history.sources.filter((s) =>
            topic.sourceIds.includes(s.id),
          )"
          :key="source.id"
          :href="source.url"
          target="_blank"
          rel="noopener noreferrer"
          >{{ source.title }} ↗</a
        >
      </div>
    </article>
    <RouterLink
      :to="{
        path: route.path,
        query: route.query,
        hash: '#faction-' + entry.id,
      }"
      class="faction-history-return"
      >回到本势力概览 ↑</RouterLink
    >
  </section>
</template>
