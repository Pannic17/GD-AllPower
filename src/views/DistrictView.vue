<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import {
  city,
  districtBySlug,
  landmarksFor,
  landmarkKinds,
} from "../data/city";
import { archive } from "../data/archive";
import SectionHeading from "../components/SectionHeading.vue";
import CityNav from "../components/CityNav.vue";
import EntityLinks from "../components/EntityLinks.vue";
import PlaceMissionLinks from "../components/PlaceMissionLinks.vue";
const route = useRoute();
const district = computed(() => districtBySlug(String(route.params.slug))!);
const lines = computed(() =>
  archive.storylines.filter((l) => district.value.storylineIds.includes(l.id)),
);
</script>
<template>
  <SectionHeading
    :eyebrow="`${district.id} / ${district.naming === 'existing' ? '沿用现有地名' : '功能性规划地区'}`"
    :title="district.name"
    :english="district.english"
    :intro="district.tagline"
  /><CityNav />
  <div class="district-intro">
    <p>{{ district.summary }}</p>
    <RouterLink
      class="linked"
      :to="{ path: '/map', query: { district: district.slug } }"
      >在地图中定位本区 ↗</RouterLink
    >
  </div>
  <div class="note">
    地名与现有剧情的关系已在页首标明；以下景观、地区边界与部分设施组合属于本次扩写草案。精确建筑位置未定，地区并非某个族群或派系的单一标签。
  </div>
  <section class="city-prose">
    <h2 class="section-head">街景与日常</h2>
    <p>{{ district.atmosphere }}</p>
    <p>{{ district.dailyLife }}</p>
    <h2 class="section-head">权力、冲突与剧情走向</h2>
    <p>{{ district.conflict }}</p>
    <p>{{ district.arc }}</p>
  </section>
  <h2 class="section-head">这里与谁有关</h2>
  <EntityLinks :ids="district.characterIds" kind="character" />
  <div class="district-storylines">
    <RouterLink
      v-for="line in lines"
      :key="line.id"
      class="linked"
      :to="`/storylines/${line.slug}`"
      >{{ line.title }} · {{ line.subtitle }}</RouterLink
    >
  </div>
  <h2 class="section-head">地区的年代变化</h2>
  <ol class="city-era-list">
    <li v-for="era in city.eras" :key="era.id">
      <span>{{ era.years }}</span>
      <div>
        <h3>{{ district.eras[era.id].title }}</h3>
        <p>{{ district.eras[era.id].text }}</p>
        <RouterLink
          :to="{
            path: '/map',
            query: { district: district.slug, era: era.id },
          }"
          >查看这一阶段的地图 →</RouterLink
        >
      </div>
    </li>
  </ol>
  <h2 class="section-head">设施与生活节点</h2>
  <div class="city-foundations">
    <article
      v-for="place in landmarksFor(district.id)"
      :id="place.id"
      :key="place.id"
    >
      <span class="eyebrow"
        >{{ place.id }} / {{ landmarkKinds[place.kind] }}</span
      >
      <h3>{{ place.name }}</h3>
      <p>{{ place.summary }}</p>
      <EntityLinks :ids="place.missionIds" kind="mission" />
    </article>
  </div>
  <h2 class="section-head">任务与地点：证据分开阅读</h2>
  <p>
    明确地点可能只是出发地、被提及地点或某一段场景；主题关联不锁定任务实际发生位置。终章分支保留互斥关系。
  </p>
  <PlaceMissionLinks :links="district.missionLinks" /><RouterLink
    class="linked"
    to="/districts"
    >← 返回全部地区</RouterLink
  >
</template>
