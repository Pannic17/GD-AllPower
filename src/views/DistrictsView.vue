<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { city, filterDistricts, landmarksFor } from "../data/city";
import { useQueryField } from "../composables/useQueryField";
import ConceptImage from "../components/ConceptImage.vue";
import CityNav from "../components/CityNav.vue";
const query = useQueryField("q");
const districts = computed(() => filterDistricts(query.value));
</script>
<template>
  <div class="place-page district-index">
    <div class="place-inner">
      <CityNav />
      <header class="district-index-heading">
        <p class="place-kicker">B / ONLY IN NEW CARTHAGE</p>
        <h1>
          EVERY BLOCK.<br /><em>ANOTHER STORY.</em
          ><span>八个地区，交错的人生</span>
        </h1>
        <p>
          从亮着灯的咖啡馆，到换班的港口。<br />选一张明信片，走进一段共同生活。
        </p>
      </header>
      <div class="place-search-row">
        <label class="search"
          ><span aria-hidden="true">⌕</span
          ><input
            v-model="query"
            aria-label="搜索地区"
            placeholder="寻找一个地区、地名或设施…"
        /></label>
        <p class="city-count" role="status">
          {{ districts.length }} / {{ city.districts.length }} 个地区
        </p>
      </div>
      <div class="district-postcards">
        <article
          v-for="(district, i) in districts"
          :key="district.id"
          class="district-card district-postcard"
          :style="{ '--place-accent': district.accent }"
          :class="{ 'postcard-offset': i % 2 === 1 }"
        >
          <ConceptImage :art="district.art" :priority="i < 2" postcard />
          <div class="district-postcard-copy">
            <p class="place-kicker">
              {{ district.id }} /
              {{ district.naming === "existing" ? "沿用地名" : "规划名称" }}
            </p>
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
                >走进这个地区 ↗</RouterLink
              ><RouterLink
                :to="{ path: '/map', query: { district: district.slug } }"
                >地图定位</RouterLink
              >
            </div>
          </div>
        </article>
      </div>
      <div v-if="!districts.length" class="empty">
        没有符合条件的地区。可尝试英文地名或清除关键词。
      </div>
      <p class="place-disclaimer">
        九张城市与地区图片均为原创生成概念图，场景服装、车辆与建筑参考1963—1972年的视觉语汇。原有地名和新增规划地区分别标注，概念图不代替剧情定案。
      </p>
    </div>
  </div>
</template>
