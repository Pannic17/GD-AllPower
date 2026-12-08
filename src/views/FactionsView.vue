<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { factionAtlas, filterFactions, factionAnchor } from "../data/factions";
import { assetUrl } from "../data/archive";
import { useQueryField } from "../composables/useQueryField";
import SectionHeading from "../components/SectionHeading.vue";
import FactionDossier from "../components/FactionDossier.vue";
const route = useRoute(),
  router = useRouter();
const q = useQueryField("q"),
  kind = useQueryField("kind");
const visible = computed(() => filterFactions(q.value, kind.value));
const firstPoliceId = computed(
  () => visible.value.find((entry) => entry.category === "law-enforcement")?.id,
);
function reset() {
  void router.replace({ path: "/factions" });
}
</script>
<template>
  <SectionHeading
    eyebrow="C2 / THE OTHER POWERS"
    title="城市中的其他力量"
    english="Power Beyond the Party"
    number="C2"
    intro="从家族餐桌到联邦档案，从大学课堂到社区诊所。不同势力，在同一座城市中争取不同的未来。"
  />
  <div class="factions-intro">
    <p>{{ factionAtlas.note }}</p>
    <div class="factions-intro-actions">
      <a class="chip" :href="assetUrl('ALL_POWER_Factions_Atlas.md')" download
        >下载完整势力介绍 ↓</a
      ><RouterLink class="chip" to="/parties"
        >黑豹解放党与政治联盟 ↗</RouterLink
      >
    </div>
  </div>
  <div class="toolbar factions-toolbar">
    <label class="search"
      ><input
        v-model="q"
        aria-label="搜索势力"
        placeholder="搜索势力、人物、任务或权力主题…" /></label
    ><select v-model="kind" aria-label="筛选势力类型">
      <option value="">全部类型</option>
      <option
        v-for="category in factionAtlas.categories"
        :key="category.id"
        :value="category.id"
      >
        {{ category.title }}
      </option>
    </select>
  </div>
  <p role="status" class="factions-status">
    显示 {{ visible.length }} / {{ factionAtlas.entries.length }} 类势力 ·
    同页完整阅读
  </p>
  <nav aria-label="势力章节导航" class="factions-jump">
    <RouterLink
      v-for="entry in visible"
      :key="entry.id"
      :style="{ '--institution-color': entry.color.hex }"
      :to="{
        path: route.path,
        query: route.query,
        hash: factionAnchor(entry.id),
      }"
      ><span class="faction-color-dot" aria-hidden="true"></span
      >{{ entry.name }}</RouterLink
    >
  </nav>
  <p class="people-draft-note">{{ factionAtlas.visualNote }}</p>
  <FactionDossier
    v-for="entry in visible"
    :key="entry.id"
    :entry="entry"
    :police-heading="entry.id === firstPoliceId"
  />
  <div v-if="!visible.length" class="empty">
    没有符合条件的势力。<button class="reset" @click="reset">
      清除筛选，查看全部
    </button>
  </div>
  <div v-if="visible.length" class="factions-end">
    <RouterLink :to="{ path: route.path, query: route.query, hash: '#content' }"
      >返回页首 ↑</RouterLink
    ><RouterLink to="/characters">按人物继续阅读 →</RouterLink>
  </div>
</template>
