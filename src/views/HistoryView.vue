<script setup lang="ts">
import { computed, ref, watch, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import { archive, assetUrl, missionById, normalize } from "../data/archive";
import { useQueryField } from "../composables/useQueryField";
import { historicalData, historicalById } from "../data/people";
import HistoricalPersonCard from "../components/HistoricalPersonCard.vue";
import HistoryRecord from "../components/HistoryRecord.vue";
import EntityLinks from "../components/EntityLinks.vue";
const route = useRoute(),
  router = useRouter();
const q = computed<string>({
  get: () => String(route.query.q || ""),
  set: (text: string) => {
    void router.replace({
      path: route.path,
      query: {
        ...route.query,
        section: peopleTab.value ? "people" : undefined,
        q: text || undefined,
      },
    });
  },
});
const adaptation = useQueryField("adaptation"),
  topic = useQueryField("topic"),
  era = useQueryField("era"),
  file = useQueryField("file");
const records = [...archive.histories].sort((a, b) =>
  a.date.localeCompare(b.date),
);
const personRecords = new Map(
  historicalData.people.map((p) => [
    p.id,
    records.filter((h) => historicalData.eventPeople[h.id]?.includes(p.id)),
  ]),
);
const topics = [...new Set(records.map((h) => h.topic))];
const adaptations = [...new Set(records.map((h) => h.adaptation))];
const periods = [
  { label: "全部年代", id: "", from: 0, to: 9999 },
  { label: "1921 — 1959", id: "1921", from: 1921, to: 1959 },
  { label: "1960 — 1967", id: "1960", from: 1960, to: 1967 },
  { label: "1968 — 1969", id: "1968", from: 1968, to: 1969 },
  { label: "1970 — 1972", id: "1970", from: 1970, to: 1972 },
  { label: "1973 — 1989", id: "1973", from: 1973, to: 1989 },
];
const term = computed(() => normalize(q.value.trim()));
const index = new Map(
  records.map((h) => [
    h.id,
    normalize(
      [
        h.id,
        h.title,
        h.alias,
        h.place,
        h.date,
        h.actualYears,
        h.topic,
        h.facts,
        h.note,
        h.adaptation,
        ...h.missionIds.map((id) => id + " " + missionById(id)?.title),
        ...(historicalData.eventPeople[h.id] || []).map((id) => {
          const p = historicalById(id);
          return p?.name + " " + p?.nameZh;
        }),
        ...h.sourceIds.map(
          (id) => id + " " + archive.sources.find((s) => s.id === id)?.title,
        ),
      ].join(" "),
    ),
  ]),
);
const events = computed(() => {
  const period = periods.find((p) => p.id === era.value) || periods[0];
  return records.filter((h) => {
    const year = Number(h.date.slice(0, 4));
    return (
      year >= period.from &&
      year <= period.to &&
      (!topic.value || h.topic === topic.value) &&
      (!adaptation.value || h.adaptation === adaptation.value) &&
      index.get(h.id)!.includes(term.value)
    );
  });
});
const peopleTab = computed<boolean>(
  () => route.hash.startsWith("#real-") || route.query.section === "people",
);
const realPeople = computed(() =>
  historicalData.people.filter((p) =>
    normalize(
      [p.id, p.name, p.nameZh, p.summary, p.boundary].join(" "),
    ).includes(term.value),
  ),
);
const current = computed(
  () => events.value.find((h) => h.id === file.value) || events.value[0],
);
const position = computed(() =>
  events.value.findIndex((h) => h.id === current.value?.id),
);
const menu = ref<HTMLElement>();
const unmapped = computed(() =>
  archive.missions
    .filter(
      (m) =>
        !m.historyIds.length &&
        term.value &&
        normalize(m.id + " " + m.title).includes(term.value),
    )
    .map((m) => m.id),
);
const related = computed(() => {
  const item = current.value;
  if (!item) return [];
  return records
    .filter(
      (h) =>
        h.id !== item.id &&
        h.missionIds.some((id) => item.missionIds.includes(id)),
    )
    .sort(
      (a, b) => Number(b.topic === item.topic) - Number(a.topic === item.topic),
    )
    .slice(0, 3);
});
function changeView(people: boolean) {
  void router.replace({
    path: route.path,
    query: people ? { section: "people" } : {},
  });
}
function follow(id: string) {
  void router.push({
    path: route.path,
    query: { file: id },
    hash: "#reading-desk",
  });
}
watch(
  [current, events, peopleTab],
  async () => {
    await nextTick();
    const list = menu.value,
      button = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (list && button) {
      const row = button.getBoundingClientRect(),
        box = list.getBoundingClientRect();
      if (row.bottom > box.bottom || row.top < box.top)
        list.scrollTop += row.top - box.top - 12;
    }
  },
  { immediate: true, flush: "post" },
);
</script>
<template>
  <div class="history-room">
    <header class="room-hero">
      <img
        :src="assetUrl('history/reading-room.webp')"
        alt=""
        width="1672"
        height="941"
      />
      <div class="room-intro">
        <div class="room-code">E1　/　HISTORICAL ARCHIVES</div>
        <h1>历史档案馆</h1>
        <div class="years">1921 <i></i> 1989</div>
        <p>
          从格林伍德的废墟到奥克兰的街头，<br />沿真实年代，查阅故事背后的历史。
        </p>
      </div>
      <small>档案室情境插图</small>
    </header>
    <nav class="shelves" aria-label="档案类别">
      <button :aria-pressed="!peopleTab" @click="changeView(false)">
        事件卷宗 <b>{{ records.length }}</b>
      </button>
      <button :aria-pressed="peopleTab" @click="changeView(true)">
        人物档案 <b>{{ historicalData.people.length }}</b>
      </button>
      <span>ALL POWER　/　历史映射</span>
    </nav>
    <div class="toolbar room-tools">
      <label class="search"
        ><svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
        </svg>
        <input
          type="search"
          v-model="q"
          :aria-label="peopleTab ? '搜索历史人物' : '搜索历史事件'"
          :placeholder="
            peopleTab
              ? '检索中英文姓名、人物编号…'
              : '检索事件、地点、人物、任务编号…'
          "
        />
      </label>
      <template v-if="!peopleTab">
        <select v-model="topic" aria-label="筛选历史主题">
          <option value="">全部主题</option>
          <option v-for="t in topics" :key="t">{{ t }}</option>
        </select>
        <select v-model="adaptation" aria-label="筛选改编方式">
          <option value="">全部改编方式</option>
          <option v-for="a in adaptations" :key="a">{{ a }}</option>
        </select>
      </template>
      <button
        v-if="q || topic || adaptation || era"
        class="reset-room"
        @click="changeView(peopleTab)"
      >
        清除筛选
      </button>
    </div>
    <template v-if="!peopleTab">
      <nav class="eras" aria-label="按事件起始年份筛选">
        <button
          v-for="p in periods"
          :key="p.id"
          :aria-pressed="p.id === era"
          @click="era = p.id"
        >
          {{ p.label }}
        </button>
      </nav>
      <div v-if="current" id="reading-desk" class="reading-desk">
        <aside class="catalogue">
          <div class="register">
            <strong>年代索引</strong
            ><span role="status"
              >{{ events.length }} / {{ records.length }} 卷</span
            >
          </div>
          <div class="catalogue-list" ref="menu" aria-label="事件目录">
            <button
              v-for="h in events"
              :key="h.id"
              :aria-current="current.id === h.id"
              @click="file = h.id"
            >
              <span
                >{{ h.date }} <b>{{ h.id }}</b></span
              ><strong>{{ h.title }}</strong>
            </button>
          </div>
          <select
            class="pocket-list"
            aria-label="选择事件卷宗"
            :value="current.id"
            @change="file = ($event.target as HTMLSelectElement).value"
          >
            <option v-for="h in events" :key="h.id" :value="h.id">
              {{ h.date }} · {{ h.title }}
            </option>
          </select>
        </aside>
        <div class="reader">
          <nav aria-label="翻阅卷宗" class="paging">
            <button
              :disabled="position <= 0"
              @click="file = events[position - 1].id"
            >
              ← 上一卷
            </button>
            <span aria-live="polite"
              >{{ position + 1 }}　/　{{ events.length }}</span
            >
            <button
              :disabled="position >= events.length - 1"
              @click="file = events[position + 1].id"
            >
              下一卷 →
            </button>
          </nav>
          <HistoryRecord :event="current" />
          <nav
            v-if="related.length"
            class="related-files"
            aria-label="同一任务的其他史实"
          >
            <strong>另见卷宗</strong>
            <button v-for="h in related" :key="h.id" @click="follow(h.id)">
              {{ h.id }} · {{ h.title }} ↗
            </button>
          </nav>
        </div>
      </div>
      <div v-else class="empty" role="status">
        <template v-if="unmapped.length"
          >这段剧情为虚构推演，没有指定单一历史事件。<EntityLinks
            :ids="unmapped"
            kind="mission"
        /></template>
        <template v-else>没有符合筛选条件的事件卷宗。</template>
        <button class="reset-room" @click="changeView(false)">
          返回全部卷宗
        </button>
      </div>
    </template>
    <section
      v-if="peopleTab || (term && realPeople.length)"
      class="historical-people-index"
    >
      <h2 class="section-head">
        真实历史人物 · {{ realPeople.length }} /
        {{ historicalData.people.length }}
      </h2>
      <div class="historical-person-grid">
        <HistoricalPersonCard
          v-for="p in realPeople"
          :key="p.id"
          :person="p"
          anchored
        >
          <details class="person-files" v-if="personRecords.get(p.id)?.length">
            <summary>关联卷宗 · {{ personRecords.get(p.id)?.length }}</summary>
            <button
              v-for="h in personRecords.get(p.id)"
              :key="h.id"
              @click="follow(h.id)"
            >
              {{ h.id }}　{{ h.title }} ↗
            </button>
          </details>
        </HistoricalPersonCard>
      </div>
      <p v-if="!realPeople.length" role="status">
        没有符合搜索条件的历史人物。
      </p>
    </section>
  </div>
</template>
<style scoped src="../styles/history.css"></style>
