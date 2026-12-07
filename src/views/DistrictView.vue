<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import {
  city,
  districtBySlug,
  landmarksFor,
  landmarkKinds,
} from "../data/city";
import { archive, assetUrl } from "../data/archive";
import CityNav from "../components/CityNav.vue";
import PlaceHero from "../components/PlaceHero.vue";
import ConceptImage from "../components/ConceptImage.vue";
import EntityLinks from "../components/EntityLinks.vue";
import PlaceMissionLinks from "../components/PlaceMissionLinks.vue";
const route = useRoute();
const district = computed(() => districtBySlug(String(route.params.slug))!);
const lines = computed(() =>
  archive.storylines.filter((l) => district.value.storylineIds.includes(l.id)),
);
const nextDistrict = computed(
  () =>
    city.districts[
      (city.districts.findIndex((d) => d.id === district.value.id) + 1) %
        city.districts.length
    ],
);
</script>
<template>
  <div
    class="place-page district-editorial"
    :style="{ '--place-accent': district.accent }"
    :key="district.id"
  >
    <PlaceHero
      :art="district.art"
      :eyebrow="`${district.id} / ${district.naming === 'existing' ? '沿用现有地名' : '功能性规划地区'}`"
      :title="district.name"
      :english="district.english"
      :intro="district.tagline"
      ><RouterLink
        class="place-button"
        :to="{ path: '/map', query: { district: district.slug } }"
        >在地图中定位 ↗</RouterLink
      ><RouterLink class="place-button subtle" to="/districts"
        >所有地区</RouterLink
      ></PlaceHero
    >
    <div class="place-inner">
      <CityNav />
      <section class="place-lead district-lead">
        <div>
          <p class="place-kicker">
            THIS IS {{ district.english.toUpperCase() }}
          </p>
          <h2>{{ district.tagline }}</h2>
          <p class="district-summary">{{ district.summary }}</p>
        </div>
        <div class="place-lead-aside">
          <p>{{ district.atmosphere }}</p>
          <p>{{ district.dailyLife }}</p>
        </div>
      </section>
      <section class="place-story-spread">
        <ConceptImage :art="district.art" postcard />
        <div>
          <p class="place-kicker">POWER / EVERYDAY LIFE</p>
          <h2>在街景背后，<br /><em>看见权力与生活。</em></h2>
          <p>{{ district.conflict }}</p>
          <p>{{ district.arc }}</p>
        </div>
      </section>
      <p class="place-disclaimer">
        本区新增景观、边界与设施组合为扩写草案，精确建筑位置未定；概念图中的人物均为环境角色，不是Simone、Robert或其他核心人物的正式造型。{{
          district.art.caption
        }}。
      </p>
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
          <span class="place-kicker"
            >{{ place.id }} / {{ landmarkKinds[place.kind] }}</span
          >
          <h3>{{ place.name }}</h3>
          <p>{{ place.summary }}</p>
          <EntityLinks :ids="place.missionIds" kind="mission" />
        </article>
      </div>
      <h2 class="section-head">任务与地点：证据分开阅读</h2>
      <p class="place-supporting-copy">
        明确地点可能只是出发地、被提及地点或一段场景；主题关联不锁定实际发生位置。终章分支保留互斥关系。
      </p>
      <PlaceMissionLinks :links="district.missionLinks" />
      <RouterLink class="next-place" :to="`/districts/${nextDistrict.slug}`"
        ><img
          :src="assetUrl(nextDistrict.art.src)"
          :alt="nextDistrict.art.alt"
          loading="lazy"
          decoding="async"
        />
        <div>
          <span class="place-kicker">NEXT STOP / 下一处街景</span>
          <h2>{{ nextDistrict.name }} <span>↗</span></h2>
          <p>{{ nextDistrict.tagline }}</p>
        </div></RouterLink
      >
    </div>
  </div>
</template>
