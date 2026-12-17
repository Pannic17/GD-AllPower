<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { archive, missionById } from "../data/archive";
import { historicalData, historicalById } from "../data/people";
import { useDetail } from "../composables/useDetail";
import type { HistoricalEvent } from "../types/narrative";
const props = defineProps<{ event: HistoricalEvent; modal?: boolean }>();
const { open } = useDetail();
const people = computed(() =>
  (historicalData.eventPeople[props.event.id] || []).map((id) =>
    historicalById(id)!,
  ),
);
const sources = computed(() =>
  props.event.sourceIds.map((id) => archive.sources.find((s) => s.id === id)!),
);
const missions = computed(() =>
  props.event.missionIds.map((id) => missionById(id)!),
);
</script>
<template>
  <article class="folio">
    <header>
      <div class="folio-mark"><span>档案编号</span>{{ event.id }}</div>
      <p class="collection">{{ event.topic }}　/　HISTORICAL RECORD</p>
      <h2 :id="modal ? 'detail-title' : 'record-title'">{{ event.title }}</h2>
      <div class="dateline">
        <time :datetime="event.date.replaceAll('.', '-')">{{
          event.date
        }}</time><span>{{ event.place }}</span>
      </div>
    </header>
    <section>
      <h3>
        史实记录
        <small v-if="event.actualYears !== event.date.slice(0, 4)">{{
          event.actualYears
        }}</small>
      </h3>
      <p v-for="(paragraph, index) in event.facts.split('\n\n')" :key="index">
        {{ paragraph }}
      </p>
      <div v-if="people.length" class="people-links">
        相关人物
        <RouterLink
          v-for="p in people"
          :key="p.id"
          :to="{ path: '/history', hash: '#real-' + p.id }"
          >{{ p.nameZh }} ↗</RouterLink
        >
      </div>
    </section>
    <section class="adaptation">
      <h3>
        游戏改编 <small>{{ event.adaptation }}</small>
      </h3>
      <p>{{ event.note }}</p>
      <div class="task-links">
        <button
          v-for="m in missions"
          :key="m.id"
          @click="open('mission', m.id)"
        >
          <b>{{ m.id }}</b> {{ m.title }} <span>{{ m.years }} ↗</span>
        </button>
      </div>
    </section>
    <section class="references">
      <h3>
        史料出处与延伸阅读 <small>{{ sources.length }} 份</small>
      </h3>
      <a
        v-for="s in sources"
        :key="s.id"
        :href="s.url"
        target="_blank"
        rel="noopener noreferrer"
        ><b>{{ s.id }}</b
        ><span>{{ s.title }} ↗</span></a
      >
    </section>
  </article>
</template>
<style scoped>
.folio {
  --type: #29241f;
  --accent: #872f29;
  --rule: #bfb29a;
  --sub: #655b4c;
  color-scheme: light;
  position: relative;
  color: var(--type);
  background: linear-gradient(
    104deg,
    #d7cbb4 0,
    #eee4cf 3%,
    #f4ecdb 34%,
    #efe4d0 98%,
    #e4d7c0
  );
  box-shadow:
    0 3px 0 -1px #ae9d83,
    0 6px 0 -2px #736756,
    0 13px 23px #0003;
  padding: clamp(22px, 3vw, 46px);
  font-family: var(--serif);
  overflow-wrap: anywhere;
}
.folio header {
  border-bottom: 3px double var(--sub);
  padding-bottom: 17px;
}
.folio .collection {
  font: 600 11px/1.5 var(--sans);
  letter-spacing: 1.4px;
  color: var(--accent);
  margin: 0 0 11px;
}
.folio-mark {
  float: right;
  transform: rotate(4deg);
  color: var(--accent);
  text-align: center;
  border: 3px double currentColor;
  padding: 4px 10px;
  margin: 0 2px 8px 14px;
  font:
    700 21px/1.18 "Courier New",
    monospace;
  letter-spacing: 2px;
}
.folio-mark span {
  display: block;
  font: 600 10px/1.6 var(--sans);
  letter-spacing: 1px;
}
.folio h2 {
  font-size: clamp(25px, 2.25vw, 36px);
  color: var(--type);
  margin: 0 0 13px;
  line-height: 1.35;
}
.dateline,
.people-links,
.task-links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  align-items: baseline;
  font: 13px/1.7 var(--sans);
  color: var(--sub);
}
.dateline time,
.folio b {
  font:
    700 14px/1.4 "Courier New",
    monospace;
  color: var(--accent);
}
.folio section {
  margin-top: 21px;
}
.folio h3 {
  display: flex;
  align-items: center;
  gap: 12px;
  font: 700 15px/1.6 var(--sans);
  letter-spacing: 1px;
  color: var(--accent);
  margin: 0 0 7px;
}
.folio small {
  font: 400 12px/1.5 var(--sans);
  color: var(--sub);
  letter-spacing: 0;
}
.folio p {
  font-size: 16px;
  line-height: 1.92;
  margin: 0 0 10px;
  color: var(--type);
}
.folio a {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-color: #90352966;
  text-underline-offset: 3px;
}
.folio a:hover {
  text-decoration-color: currentColor;
}
.folio .adaptation {
  border-top: 1px solid var(--rule);
  padding-top: 17px;
}
.task-links {
  gap: 6px;
}
.task-links button {
  font: 13px/1.6 var(--sans);
  padding: 5px 8px;
  text-align: left;
  color: var(--type);
  border: 1px solid var(--rule);
  background: #fff3;
}
.task-links button:hover {
  background: #e4d6bb;
  border-color: var(--accent);
}
.task-links button span {
  color: var(--sub);
  font-size: 11px;
  margin-left: 3px;
}
.folio .references {
  border-top: 1px dashed #a5957d;
  padding-top: 14px;
}
.references a {
  display: flex;
  gap: 12px;
  align-items: baseline;
  padding: 3px 0;
  font: 13px/1.6 var(--sans);
}
.references b {
  font-size: 12px;
  color: var(--sub);
}
.folio :is(a, button):focus-visible {
  outline: 2px solid var(--accent);
}
@media (max-width: 600px) {
  .folio {
    padding: 20px 18px;
  }
  .folio .collection {
    padding-top: 8px;
    font-size: 10px;
    letter-spacing: 0;
  }
  .folio-mark {
    font-size: 17px;
    margin-bottom: 0;
    padding: 3px 6px;
  }
  .folio h2 {
    clear: both;
    padding-top: 8px;
    font-size: 23px;
    text-wrap: balance;
  }
  .folio p {
    font-size: 15px;
  }
  .dateline {
    gap: 2px 10px;
  }
}
</style>
