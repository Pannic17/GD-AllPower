<script setup lang="ts">
import { RouterLink } from "vue-router";
import { city } from "../data/city";
import { assetUrl } from "../data/archive";
import StorySettingsSection from "../components/StorySettingsSection.vue";
import CityNav from "../components/CityNav.vue";
import PlaceHero from "../components/PlaceHero.vue";
import ConceptImage from "../components/ConceptImage.vue";
</script>
<template>
  <div class="place-page city-editorial">
    <PlaceHero
      :art="city.art"
      eyebrow="A / WELCOME TO THE PEOPLE'S STREETS"
      title="基础设定"
      english="Foundations"
      intro="1963—1972 · 新迦太基，一座城市与一场革命。"
      ><RouterLink to="/districts" class="place-button"
        >走进八个地区 ↗</RouterLink
      ><RouterLink to="/map" class="place-button subtle"
        >展开城市地图</RouterLink
      ></PlaceHero
    >
    <div class="place-inner">
      <CityNav />
      <nav class="party-navigation" aria-label="基础设定章节">
        <RouterLink to="/city#story-settings">故事与固定设定</RouterLink
        ><RouterLink to="/city#city-life">城市介绍</RouterLink>
      </nav>
      <StorySettingsSection />
      <section id="city-life" class="place-lead">
        <div>
          <p class="place-kicker">BUILT BY PEOPLE. SHAPED BY POWER.</p>
          <h2>街道上的人，<br /><em>共同生活的制度。</em></h2>
          <p>{{ city.introduction[0] }}</p>
        </div>
        <div class="place-lead-aside">
          <span class="place-stamp">NEW CARTHAGE<br />1963 — 1972</span>
          <p>{{ city.introduction[1] }}</p>
          <div class="place-stat-strip">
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
        </div>
      </section>
      <section class="place-story-spread">
        <ConceptImage :art="city.districts[1].art" postcard />
        <div>
          <p class="place-kicker">A CITY IS MORE THAN ITS SKYLINE</p>
          <h2>故事发生在<br /><em>有人生活的地方。</em></h2>
          <p>{{ city.introduction[2] }}</p>
          <p>{{ city.introduction[3] }}</p>
          <RouterLink class="place-text-link" to="/storylines"
            >跟随人物走过这座城 →</RouterLink
          >
        </div>
      </section>
      <section class="place-destinations">
        <header class="place-section-heading">
          <div>
            <p class="place-kicker">PLACES TO KNOW</p>
            <h2>每条街，<em>都有自己的声音。</em></h2>
          </div>
          <RouterLink to="/districts" class="place-text-link"
            >探索全部地区 ↗</RouterLink
          >
        </header>
        <div class="place-teaser-grid">
          <RouterLink
            v-for="district in city.districts.slice(0, 4)"
            :key="district.id"
            :to="`/districts/${district.slug}`"
            class="place-teaser"
            ><img
              :src="assetUrl(district.art.src)"
              :alt="district.art.alt"
              loading="lazy"
              decoding="async"
              width="1672"
              height="941"
            />
            <div>
              <span>{{ district.id }} / {{ district.art.year }}</span>
              <h3>{{ district.name }}</h3>
              <p>{{ district.tagline }}</p>
            </div>
            <b aria-hidden="true">↗</b></RouterLink
          >
        </div>
      </section>
      <h2 class="section-head">城市怎样运转</h2>
      <div class="city-foundations">
        <article v-for="(item, i) in city.foundations" :key="item.title">
          <span class="place-kicker">0{{ i + 1 }} / CITY LIFE</span>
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
      <div class="place-closing">
        <p class="place-kicker">THE CITY CONTINUES</p>
        <h2>革命之后，<br />生活仍要继续。</h2>
        <RouterLink class="place-button" to="/map"
          >在地图中继续探索 ↗</RouterLink
        ><a
          :href="assetUrl('ALL_POWER_City_Atlas.md')"
          download
          class="place-text-link"
          >下载城市与地区图志</a
        >
      </div>
      <p class="place-disclaimer">
        {{ city.boundary }} 本页图片为原创生成的虚构场景概念，不是历史照片。
      </p>
    </div>
  </div>
</template>
