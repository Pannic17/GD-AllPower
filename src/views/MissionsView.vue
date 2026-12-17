<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { archive, chapters, normalize, typeNames } from "../data/archive";
import { useQueryField } from "../composables/useQueryField";
import SectionHeading from "../components/SectionHeading.vue";
import ArchiveStats from "../components/ArchiveStats.vue";
import MissionCard from "../components/MissionCard.vue";
const route = useRoute(),
  router = useRouter();
const q = useQueryField("q"),
  act = useQueryField("act"),
  type = useQueryField("type"),
  person = useQueryField("person"),
  event = useQueryField("event");
const searchIndex = new Map(
  archive.missions.map((m) => [
    m.id,
    normalize(
      [
        m.id,
        m.title,
        m.titleEn,
        m.summary,
        m.historicalNote,
        ...m.story,
        m.aftermath,
        ...archive.characters
          .filter((c) => m.characterIds.includes(c.id))
          .map((c) => c.name),
        ...archive.histories
          .filter((h) => m.historyIds.includes(h.id))
          .map((h) => [h.title, h.alias].join(" ")),
      ].join(" "),
    ),
  ]),
);
const results = computed(() =>
  archive.missions.filter(
    (m) =>
      (!act.value || m.actId === act.value) &&
      (!type.value || m.type === type.value) &&
      (!person.value || m.characterIds.includes(person.value)) &&
      (!event.value || m.historyIds.includes(event.value)) &&
      (!q.value.trim() ||
        searchIndex.get(m.id)!.includes(normalize(q.value.trim()))),
  ),
);
const groups = computed(() =>
  chapters
    .map((a) => ({
      ...a,
      tasks: results.value.filter((m) => m.actId === a.id),
    }))
    .filter((a) => a.tasks.length),
);
function clear() {
  void router.replace({ path: route.path, query: {} });
}
</script>
<template>
  <SectionHeading
    eyebrow="THE MISSION FILES / 任务总档"
    title="任务档案"
    english="The Mission Files"
    number="D4"
    intro="搜索任务、人物、历史事件或剧情关键词；筛选条件可随网址分享和恢复。"
  /><ArchiveStats />
  <div class="toolbar">
    <label class="search"
      ><span aria-hidden="true">⌕</span
      ><input
        v-model="q"
        aria-label="搜索任务"
        placeholder="搜索任务、人物、历史事件或关键词…" /></label
    ><select v-model="act" aria-label="筛选篇章">
      <option value="">全部篇章</option>
      <option v-for="a in chapters" :key="a.id" :value="a.id">
        {{ a.label }} · {{ a.title }}
      </option></select
    ><select v-model="person" aria-label="筛选人物">
      <option value="">全部人物</option>
      <option v-for="c in archive.characters" :key="c.id" :value="c.id">
        {{ c.name }}
      </option></select
    ><select v-model="event" aria-label="筛选历史事件">
      <option value="">全部历史事件</option>
      <option v-for="h in archive.histories" :key="h.id" :value="h.id">
        {{ h.title }}
      </option>
    </select>
  </div>
  <div class="filter-row">
    <button class="chip" :class="{ active: !type }" @click="type = ''">
      全部任务</button
    ><button
      v-for="(label, key) in typeNames"
      :key="key"
      class="chip"
      :class="{ active: type === key }"
      @click="type = key"
    >
      {{ label }}
    </button>
  </div>
  <div class="result-line">
    <span role="status"
      >显示 {{ results.length }} /
      {{ archive.missions.length }} 个候选任务</span
    ><button class="reset" @click="clear">清除筛选</button>
  </div>
  <section v-for="group in groups" :key="group.id">
    <div class="act-heading">
      <span class="num">{{ group.label }}</span>
      <h2>{{ group.title }}</h2>
      <small>{{ group.years }}</small>
    </div>
    <MissionCard v-for="task in group.tasks" :key="task.id" :mission="task" />
  </section>
  <div v-if="!results.length" class="empty">
    没有符合条件的任务。可缩短关键词或清除筛选。
  </div>
</template>
