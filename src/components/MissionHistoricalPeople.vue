<script setup lang="ts">
import { computed } from "vue";
import type { Mission } from "../types/narrative";
import { peopleForMission, historicalData } from "../data/people";
import { archive, characterById, historyById } from "../data/archive";
import HistoricalPersonCard from "./HistoricalPersonCard.vue";
const props = defineProps<{ mission: Mission }>();
const entries = computed(() => peopleForMission(props.mission));
const eventSources = computed(() => {
  const sources = props.mission.historyIds.flatMap((id) => [
    ...(historicalData.eventLinks?.[id] || []),
    ...archive.sources
      .filter((s) => historyById(id)?.sourceIds.includes(s.id))
      .map((s) => ({ title: s.title, url: s.url })),
  ]);
  return sources.filter(
    (s, i, all) => all.findIndex((x) => x.url === s.url) === i,
  );
});
</script>
<template>
  <details
    v-if="entries.length || eventSources.length"
    class="historical-context"
  >
    <summary>
      <template v-if="entries.length"
        >历史人物参照 · {{ entries.length }} 位</template
      ><template v-else>历史背景资料</template>
      <span>真实人物与虚构角色分列</span>
    </summary>
    <p v-if="entries.length">
      以下人物用于理解角色原型或历史背景，不表示他们实施了本作的虚构情节；游戏年份也可能不同于真实事件年份。
    </p>
    <p v-else>
      该事件没有指定单一人物原型。可从以下档案了解事件背景，游戏场景与人物关系为虚构。
    </p>
    <div class="historical-person-grid">
      <div v-for="entry in entries" :key="entry.person.id">
        <p class="historical-connection">
          <span v-if="entry.characterIds.length"
            >角色原型参照：{{
              entry.characterIds.map((id) => characterById(id)?.name).join("、")
            }}</span
          >
          <span v-if="entry.historyIds.length"
            >事件背景：{{
              entry.historyIds.map((id) => historyById(id)?.title).join("、")
            }}</span
          >
        </p>
        <HistoricalPersonCard :person="entry.person" />
      </div>
    </div>
    <div v-if="eventSources.length" class="historical-event-sources">
      <h3>历史事件资料</h3>
      <a
        v-for="source in eventSources"
        :key="source.url"
        :href="source.url"
        target="_blank"
        rel="noopener noreferrer"
        class="historical-source"
        >{{ source.title }} ↗</a
      >
    </div>
  </details>
</template>
