<script setup lang="ts">
import { RouterLink } from "vue-router";
import { city } from "../data/city";
import { assetUrl } from "../data/archive";
import SectionHeading from "../components/SectionHeading.vue";
import CityNav from "../components/CityNav.vue";
</script>
<template>
  <SectionHeading
    eyebrow="CITY DOSSIER / 城市介绍"
    :title="city.name"
    :english="city.english"
    number="09"
    :intro="city.subtitle"
  /><CityNav />
  <div class="city-hero">
    <div>
      <span class="eyebrow">FICTIONAL INDUSTRIAL PORT / 1963—1972</span>
      <h2>街道上的人，<br />共同生活的制度。</h2>
      <p>
        从一扇校门，到一座城市的权力；从夜总会后间，到革命之后仍然开着的诊所。
      </p>
      <RouterLink class="city-primary-link" to="/map"
        >展开城市地图 →</RouterLink
      >
    </div>
    <div class="city-hero-index">
      <span
        >{{ String(city.districts.length).padStart(2, "0") }}
        <small>叙事地区</small></span
      ><span>{{ city.landmarks.length }} <small>设施节点</small></span
      ><span
        >{{ String(city.eras.length).padStart(2, "0") }}
        <small>年代切片</small></span
      >
      <p>原创世界观 · 空间规划草案</p>
    </div>
  </div>
  <div class="note">{{ city.boundary }}</div>
  <section class="city-prose">
    <p v-for="paragraph in city.introduction" :key="paragraph">
      {{ paragraph }}
    </p>
  </section>
  <h2 class="section-head">城市怎样运转</h2>
  <div class="city-foundations">
    <article v-for="item in city.foundations" :key="item.title">
      <h3>{{ item.title }}</h3>
      <p>{{ item.text }}</p>
    </article>
  </div>
  <h2 class="section-head">同一座城，不同年代</h2>
  <ol class="city-era-list">
    <li v-for="era in city.eras" :key="era.id">
      <span>{{ era.years }}</span>
      <div>
        <h3>{{ era.title }}</h3>
        <p>{{ era.summary }}</p>
        <RouterLink :to="{ path: '/map', query: { era: era.id } }"
          >在地图上阅读这一阶段 →</RouterLink
        >
      </div>
    </li>
  </ol>
  <div class="filter-row">
    <RouterLink to="/districts" class="linked">逐区阅读</RouterLink
    ><a :href="assetUrl('ALL_POWER_City_Atlas.md')" download class="linked"
      >下载城市与地区图志</a
    >
  </div>
</template>
