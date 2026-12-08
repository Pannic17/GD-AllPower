<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import {
  factionAtlas,
  filterFactions,
  factionArt,
  factionPath,
} from "../data/factions";
import { assetUrl } from "../data/archive";
import { useQueryField } from "../composables/useQueryField";
import SectionHeading from "../components/SectionHeading.vue";
const route = useRoute();
const router = useRouter();
const q = useQueryField("q");
const kind = useQueryField("kind");
const visible = computed(() => filterFactions(q.value, kind.value));
const categoryName = (id: string) =>
  factionAtlas.categories.find((category) => category.id === id)?.title;
function reset() {
  void router.replace({ path: "/factions" });
}
</script>

<template>
  <header class="factions-directory-heading">
    <SectionHeading
      eyebrow="C2 / THE OTHER POWERS"
      title="城市中的其他力量"
      english="Power Beyond the Party"
      number="C2"
      intro="从家族餐桌到联邦档案，从大学课堂到社区诊所。选择一方势力，进入它的完整档案。"
    />
  </header>
  <div class="toolbar factions-toolbar">
    <label class="search"
      ><input
        v-model="q"
        aria-label="搜索势力"
        placeholder="搜索势力、人物、任务或权力主题…"
    /></label>
    <select v-model="kind" aria-label="筛选势力类型">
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
    选择档案阅读详情
  </p>
  <div class="factions-directory" aria-label="其他势力目录">
    <RouterLink
      v-for="entry in visible"
      :key="entry.id"
      class="faction-directory-card"
      :data-institution="entry.id"
      :style="{ '--institution-color': entry.color.hex }"
      :to="{ path: factionPath(entry.id), query: route.query }"
      :aria-label="`阅读${entry.name}完整档案`"
    >
      <div class="faction-directory-cover">
        <img
          :src="assetUrl(factionArt(entry).src)"
          :alt="factionArt(entry).alt"
          loading="lazy"
          decoding="async"
          width="1672"
          height="941"
        />
      </div>
      <div class="faction-directory-copy">
        <p class="eyebrow">{{ entry.english }}</p>
        <h2>{{ entry.name }}</h2>
        <p class="faction-directory-summary">{{ entry.summary }}</p>
        <div class="faction-directory-meta">
          <span
            ><i class="faction-color-dot" aria-hidden="true"></i
            >{{ categoryName(entry.category) }}</span
          ><small v-if="entry.institutions?.length"
            >含 {{ entry.institutions.length }} 个附属机构</small
          >
        </div>
        <span class="faction-directory-read"
          >阅读完整档案 <span aria-hidden="true">↗</span></span
        >
      </div>
    </RouterLink>
  </div>
  <div v-if="!visible.length" class="empty">
    没有符合条件的势力。<button class="reset" @click="reset">
      清除筛选，查看全部
    </button>
  </div>
  <footer class="factions-directory-footer">
    <a :href="assetUrl('ALL_POWER_Factions_Atlas.md')" download
      >下载完整势力介绍 ↓</a
    ><RouterLink to="/parties">黑豹党介绍 →</RouterLink
    ><RouterLink to="/rainbow-coalition">彩虹联盟 →</RouterLink>
  </footer>
</template>
