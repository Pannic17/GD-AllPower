<script setup lang="ts">
import { computed, ref, nextTick } from "vue";
import { RouterLink } from "vue-router";
import {
  city,
  districtBySlug,
  districtById,
  landmarksFor,
  conditionNames,
  landmarkKinds,
} from "../data/city";
import { assetUrl } from "../data/archive";
import { useQueryField } from "../composables/useQueryField";
import ConceptImage from "../components/ConceptImage.vue";
import CityNav from "../components/CityNav.vue";
import CityMap from "../components/CityMap.vue";
import PlaceMissionLinks from "../components/PlaceMissionLinks.vue";
const districtQuery = useQueryField("district", "west-end"),
  eraQuery = useQueryField("era", "streets"),
  layer = useQueryField("layer", "atlas"),
  category = useQueryField("category");
const district = computed(
  () => districtBySlug(districtQuery.value) || city.districts[0],
);
const era = computed(
  () => city.eras.find((e) => e.id === eraQuery.value) || city.eras[0],
);
const condition = computed(() => district.value.eras[era.value.id]);
const selectedPlace = ref(""),
  showPlaces = ref(true),
  zoom = ref(1),
  mapScroller = ref<HTMLElement>(),
  inspector = ref<HTMLElement>();
const activePlace = computed(() =>
  city.landmarks.find(
    (p) => p.id === selectedPlace.value && p.districtId === district.value.id,
  ),
);
const visiblePlaces = computed(() =>
  landmarksFor(district.value.id).filter(
    (p) => !category.value || p.kind === category.value,
  ),
);
function selectDistrict(slug: string) {
  districtQuery.value = slug;
  selectedPlace.value = "";
}
async function selectPlace(id: string) {
  const p = city.landmarks.find((p) => p.id === id)!;
  districtQuery.value = districtById(p.districtId)!.slug;
  selectedPlace.value = id;
  await nextTick();
  inspector.value?.scrollIntoView({ block: "nearest", behavior: "smooth" });
}
function resetZoom() {
  zoom.value = 1;
  mapScroller.value?.scrollTo({ left: 0, top: 0 });
}
</script>
<template>
  <div class="place-page map-editorial">
    <header class="map-atlas-masthead">
      <img
        class="map-masthead-image"
        :src="assetUrl(city.art.src)"
        :alt="city.art.alt"
        fetchpriority="high"
        decoding="async"
        width="1672"
        height="941"
      />
      <div class="map-masthead-shade" />
      <div class="map-masthead-copy">
        <p class="place-kicker">C / EXPLORE THE PEOPLE'S STREETS</p>
        <h1>NEW CARTHAGE<br /><em>ATLAS.</em><span>把故事放回城市</span></h1>
        <p>
          沿着街道，读懂一座城。<br />在地区、人物与共同生活之间，找到故事的坐标。
        </p>
      </div>
      <div class="map-masthead-index">
        <span
          ><b>{{ String(city.districts.length).padStart(2, "0") }}</b
          >叙事地区</span
        ><span
          ><b>{{ city.landmarks.length }}</b
          >设施节点</span
        ><span
          ><b>{{ String(city.eras.length).padStart(2, "0") }}</b
          >年代切片</span
        >
      </div>
      <small class="map-masthead-credit">原创城市概念图 / 空间规划草案</small>
    </header>
    <div class="place-inner">
      <CityNav />
      <section class="map-controls-panel" aria-label="地图阅读设置">
        <div class="map-control-heading">
          <p class="place-kicker">CHOOSE YOUR VIEW</p>
          <h2>选择一种方式，<em>走进城市。</em></h2>
        </div>
        <div class="map-toolbar">
          <label
            >城市年代<select v-model="eraQuery" aria-label="选择城市年代">
              <option v-for="item in city.eras" :key="item.id" :value="item.id">
                {{ item.years }} · {{ item.title }}
              </option>
            </select></label
          ><label
            >地图视图<select v-model="layer" aria-label="选择地图视图">
              <option value="atlas">模拟城市地图</option>
              <option value="diagram">结构示意图</option>
            </select></label
          ><label
            >设施类别<select v-model="category" aria-label="筛选地图设施">
              <option value="">全部设施</option>
              <option
                v-for="(label, key) in landmarkKinds"
                :key="key"
                :value="key"
              >
                {{ label }}
              </option>
            </select></label
          ><label class="map-checkbox"
            ><input v-model="showPlaces" type="checkbox" />显示设施编号</label
          >
        </div>
        <div class="map-era-note">
          <span class="eyebrow">{{ era.years }} / {{ era.title }}</span>
          <p>{{ era.summary }}</p>
        </div>
      </section>
      <div class="city-map-layout">
        <section class="city-map-frame" aria-label="城市地图画布">
          <div class="map-zoom-controls">
            <button
              class="chip"
              aria-label="缩小城市地图"
              :disabled="zoom <= 1"
              @click="zoom = Math.max(1, zoom - 0.25)"
            >
              −</button
            ><span aria-live="polite">{{ Math.round(zoom * 100) }}%</span
            ><button
              class="chip"
              aria-label="放大城市地图"
              :disabled="zoom >= 2.5"
              @click="zoom = Math.min(2.5, zoom + 0.25)"
            >
              ＋</button
            ><button class="chip" @click="resetZoom">完整地图</button
            ><a
              :href="assetUrl('maps/new-carthage-atlas.png')"
              target="_blank"
              rel="noopener"
              class="map-original-link"
              >打开原图 ↗</a
            >
          </div>
          <div
            ref="mapScroller"
            class="city-map-scroll"
            tabindex="0"
            aria-label="可滚动缩放的模拟城市地图"
          >
            <div :style="{ width: `${zoom * 100}%` }">
              <CityMap
                :selected="district.slug"
                :era="era.id"
                :illustrated="layer !== 'diagram'"
                :category="category"
                :show-places="showPlaces"
                @select="selectDistrict"
                @place="selectPlace"
              />
            </div>
          </div>
          <div class="map-legend" aria-label="地图图例">
            <span v-for="(name, key) in conditionNames" :key="key" :class="key"
              ><i />{{ name }}</span
            >
          </div>
          <p class="map-caption">
            生成式城市概念图 · 无真实比例尺或经纬度 ·
            方位与设施落点为规划草案。年代切换改变叙事标注，底图不是各年份的实景复原。
          </p>
        </section>
        <aside
          ref="inspector"
          class="map-inspector"
          aria-label="选中地区介绍"
          aria-live="polite"
        >
          <ConceptImage
            :art="district.art"
            postcard
            class="map-district-concept"
          />
          <div class="map-inspector-copy">
            <span class="eyebrow"
              >{{ district.id }} /
              {{
                district.naming === "existing" ? "沿用地名" : "规划名称"
              }}</span
            >
            <h2>{{ district.name }}</h2>
            <div class="district-english">{{ district.english }}</div>
            <p>{{ district.summary }}</p>
            <div class="map-district-era" :class="condition.condition">
              <span
                >{{ conditionNames[condition.condition] }} /
                {{ era.years }}</span
              >
              <h3>{{ condition.title }}</h3>
              <p>{{ condition.text }}</p>
            </div>
            <div v-if="activePlace" class="map-active-place">
              <span class="eyebrow">{{ activePlace.id }} / 选中设施</span>
              <h3>{{ activePlace.name }}</h3>
              <p>{{ activePlace.summary }}</p>
            </div>
            <RouterLink class="linked" :to="`/districts/${district.slug}`"
              >阅读本区完整介绍 →</RouterLink
            >
            <h3 class="map-subheading">本区设施</h3>
            <p v-if="!visiblePlaces.length">
              当前类别在本区没有设施，可切换类别或选择其他地区。
            </p>
            <button
              v-for="place in visiblePlaces"
              :key="place.id"
              class="map-place-row"
              :class="{ active: activePlace?.id === place.id }"
              @click="selectedPlace = place.id"
            >
              <span>{{ place.id }}</span>
              <div>
                <strong>{{ place.name }}</strong><small>{{
                  landmarkKinds[place.kind]
                }}</small>
              </div>
            </button>
          </div>
        </aside>
      </div>
      <nav class="map-district-switch" aria-label="按名称选择地图地区">
        <button
          v-for="item in city.districts"
          :key="item.id"
          class="chip"
          :class="{ active: item.id === district.id }"
          :aria-pressed="item.id === district.id"
          @click="selectDistrict(item.slug)"
        >
          {{ item.name }}
        </button>
      </nav>
      <section class="map-linked-missions">
        <h2 class="section-head">{{ district.name }} · 对应剧情</h2>
        <p>
          “明确地点”与“主题关联”按文本证据分别标注，不表示任务全程发生于此。终章分支保留各自路线。
        </p>
        <PlaceMissionLinks :links="district.missionLinks" />
      </section>
      <h2 class="section-head">怎样阅读这张地图</h2>
      <div class="city-foundations">
        <article v-for="guide in city.mapGuide" :key="guide.title">
          <h3>{{ guide.title }}</h3>
          <p>{{ guide.text }}</p>
        </article>
      </div>
      <div class="note">{{ city.boundary }}</div>
      <div class="filter-row">
        <a
          :href="assetUrl('maps/new-carthage-atlas.png')"
          download
          class="linked"
          >下载模拟城市地图</a
        ><a :href="assetUrl('ALL_POWER_City_Atlas.md')" download class="linked"
          >下载城市与地区图志</a
        >
      </div>
    </div>
  </div>
</template>
