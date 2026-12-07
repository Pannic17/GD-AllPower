<script setup lang="ts">
import { computed } from "vue";
import { archive, normalize } from "../data/archive";
import { useDetail } from "../composables/useDetail";
import { useQueryField } from "../composables/useQueryField";
import SectionHeading from "../components/SectionHeading.vue";
const q = useQueryField("q"),
  faction = useQueryField("faction");
const { open } = useDetail();
const factions = [...new Set(archive.characters.map((c) => c.faction))];
const people = computed(() =>
  archive.characters.filter(
    (c) =>
      (!faction.value || c.faction === faction.value) &&
      normalize(
        [c.name, c.role, c.prototype, c.description].join(" "),
      ).includes(normalize(q.value.trim())),
  ),
);
</script>
<template>
  <SectionHeading
    eyebrow="THE PEOPLE / 人物与关系"
    title="革命中的人们"
    english="People & Relationships"
    number="03"
    intro="查阅游戏职务、历史原型与关系。选择人物，展开其关系图和关联任务。"
  />
  <div class="toolbar">
    <label class="search"
      ><input
        v-model="q"
        aria-label="搜索人物"
        placeholder="搜索人物、职务或历史原型…" /></label
    ><select v-model="faction" aria-label="筛选人物阵营">
      <option value="">全部阵营</option>
      <option v-for="item in factions" :key="item">{{ item }}</option>
    </select>
  </div>
  <p role="status">显示 {{ people.length }} / 54 名人物</p>
  <div class="card-grid">
    <button
      v-for="person in people"
      :key="person.id"
      class="char-card"
      @click="open('character', person.id)"
    >
      <span class="initial">{{ person.name.slice(0, 1) }}</span>
      <h3>{{ person.name }}</h3>
      <p>{{ person.role }}</p>
      <p>{{ person.faction }}</p>
      <span class="count"
        >{{ person.missionIds.length }} 个关联任务 · 虚构人物</span
      >
    </button>
  </div>
  <div v-if="!people.length" class="empty">没有符合条件的人物。</div>
</template>
