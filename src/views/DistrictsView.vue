<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { filterDistricts, landmarksFor } from "../data/city";
import { useQueryField } from "../composables/useQueryField";
import SectionHeading from "../components/SectionHeading.vue";
import CityNav from "../components/CityNav.vue";
const query = useQueryField("q");
const districts = computed(() => filterDistricts(query.value));
</script>
<template>
  <SectionHeading
    eyebrow="NEIGHBORHOODS / 地区介绍"
    title="八个地区，交错的人生"
    english="District Atlas"
    number="10"
    intro="从居民怎样生活开始阅读地点，再沿任务与人物线进入它的变化。"
  /><CityNav />
  <div class="toolbar">
    <label class="search"
      ><input
        v-model="query"
        aria-label="搜索地区"
        placeholder="搜索地区、英文名或设施…"
    /></label>
  </div>
  <p class="city-count" role="status">
    显示 {{ districts.length }} / 8 个地区 · 已有地名与功能性规划名称分别标注
  </p>
  <div class="district-grid">
    <article
      v-for="district in districts"
      :key="district.id"
      class="district-card"
    >
      <div class="eyebrow">
        {{ district.id }} /
        {{ district.naming === "existing" ? "沿用地名" : "规划名称" }}
      </div>
      <h2>
        <RouterLink :to="`/districts/${district.slug}`">{{
          district.name
        }}</RouterLink>
      </h2>
      <div class="district-english">{{ district.english }}</div>
      <h3>{{ district.tagline }}</h3>
      <p>{{ district.summary }}</p>
      <small
        >{{ landmarksFor(district.id).length }} 个设施节点 ·
        {{ district.missionLinks.length }} 个地点／主题任务</small
      >
      <div class="district-card-links">
        <RouterLink :to="`/districts/${district.slug}`"
          >阅读地区档案 →</RouterLink
        ><RouterLink :to="{ path: '/map', query: { district: district.slug } }"
          >地图定位 ↗</RouterLink
        >
      </div>
    </article>
  </div>
  <div v-if="!districts.length" class="empty">
    没有符合条件的地区。可尝试英文地名或清除关键词。
  </div>
</template>
