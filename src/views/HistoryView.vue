<script setup lang="ts">
import { computed } from "vue";
import { archive, normalize } from "../data/archive";
import { useDetail } from "../composables/useDetail";
import { useQueryField } from "../composables/useQueryField";
import SectionHeading from "../components/SectionHeading.vue";
import EntityLinks from "../components/EntityLinks.vue";
const q = useQueryField("q"),
  adaptation = useQueryField("adaptation");
const { open } = useDetail();
const adaptations = [...new Set(archive.histories.map((h) => h.adaptation))];
const events = computed(() =>
  archive.histories.filter(
    (h) =>
      (!adaptation.value || h.adaptation === adaptation.value) &&
      normalize(
        [h.title, h.actualYears, h.note, ...h.missionIds].join(" "),
      ).includes(normalize(q.value.trim())),
  ),
);
</script>
<template>
  <SectionHeading
    eyebrow="HISTORY & FICTION / 历史映射"
    title="真实历史，虚构重组"
    english="History & Adaptation"
    number="05"
    intro="43条原版索引全部保留，真实事件、实际年份和剧情移置分列。"
  />
  <div class="note">
    <strong>关键边界：</strong
    >塔斯基吉不是主动感染实验；Blackwood轰炸为架空剧情，参考跨年代历史意象；游戏人物的责任链不能归为历史事实。
  </div>
  <div class="toolbar">
    <label class="search"
      ><input
        v-model="q"
        aria-label="搜索历史事件"
        placeholder="搜索事件、年份或任务编号…" /></label
    ><select v-model="adaptation" aria-label="筛选改编方式">
      <option value="">全部改编方式</option>
      <option v-for="item in adaptations" :key="item">{{ item }}</option>
    </select>
  </div>
  <p role="status">显示 {{ events.length }} / 43 条历史映射</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>真实历史事件</th>
          <th>实际年份</th>
          <th>改编与历史边界</th>
          <th>对应游戏任务</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="event in events" :key="event.id">
          <td>
            <button @click="open('history', event.id)">
              {{ event.title }}
            </button>
          </td>
          <td>{{ event.actualYears }}</td>
          <td>
            <span class="tag">{{ event.adaptation }}</span>
            <p>{{ event.note }}</p>
          </td>
          <td><EntityLinks :ids="event.missionIds" kind="mission" /></td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-if="!events.length" class="empty">没有符合条件的历史映射。</div>
</template>
