<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { archive, storylineBySlug, missionById } from "../data/archive";
import { useQueryField } from "../composables/useQueryField";
import SectionHeading from "../components/SectionHeading.vue";
import MissionArticle from "../components/MissionArticle.vue";
import EntityLinks from "../components/EntityLinks.vue";
import RouteCards from "../components/RouteCards.vue";
import ReadingMode from "../components/ReadingMode.vue";
import StorylineConcepts from "../components/StorylineConcepts.vue";
const route = useRoute();
const line = computed(() => storylineBySlug(String(route.params.slug))!);
const mode = useQueryField("mode");
</script>
<template>
  <SectionHeading
    :eyebrow="`STORY THREAD / ${line.id}`"
    :title="line.title"
    :english="line.subtitle"
    :intro="line.opening"
  />
  <nav class="storyline-switch" aria-label="切换故事线">
    <RouterLink class="chip" to="/storylines">全部故事线</RouterLink
    ><RouterLink
      v-for="item in archive.storylines"
      :key="item.id"
      class="chip"
      active-class="active"
      :to="`/storylines/${item.slug}`"
      >{{ item.title }}</RouterLink
    >
  </nav>
  <div class="storyline-people">
    <EntityLinks :ids="line.characterIds" kind="character" />
  </div>
  <div class="storyline-destination">
    <span>这条线最终走向</span>
    <p>{{ line.ending }}</p>
  </div>
  <StorylineConcepts :storyline-id="line.id" />
  <ReadingMode />
  <nav class="storyline-milestones" aria-label="本故事线的剧情阶段">
    <RouterLink
      v-for="(stage, i) in line.stages"
      :key="stage.id"
      :to="{ path: route.path, query: route.query, hash: `#${stage.id}` }"
      ><b>{{ String(i + 1).padStart(2, "0") }}</b
      ><span
        >{{ stage.title }}<small>{{ stage.years }}</small></span
      ></RouterLink
    >
  </nav>
  <div class="storyline-reading">
    <section
      v-for="(stage, i) in line.stages"
      :id="stage.id"
      :key="stage.id"
      class="storyline-stage"
    >
      <header class="storyline-stage-head">
        <span>{{ String(i + 1).padStart(2, "0") }}</span>
        <div>
          <div class="eyebrow">{{ stage.years }}</div>
          <h2>{{ stage.title }}</h2>
        </div>
      </header>
      <p class="storyline-context">{{ stage.summary }}</p>
      <div v-if="stage.kind === 'outcomes'" class="note">
        以下包含候选个人结局，按条件选择或组合，不是必然依次发生的事件。
      </div>
      <MissionArticle
        v-for="id in stage.missionIds"
        :key="id"
        :mission="missionById(id)!"
        :outline="mode === 'outline'"
        :current-line="line.id"
      />
      <div v-if="stage.kind === 'fork'" class="storyline-fork">
        <h3>此处进入一条终章路线</h3>
        <p>
          选择一页阅读该分支，完成后回到本线继续M60及后续。五条路线不是连续的五章。
        </p>
        <RouteCards :ids="line.routeIds" />
      </div>
    </section>
  </div>
  <div class="storyline-end">
    <span class="eyebrow">{{ line.id }} / 本线阅读结束</span>
    <h2>{{ line.subtitle }}</h2>
    <p>{{ line.ending }}</p>
    <RouterLink class="linked" to="/storylines">选择另一条故事线</RouterLink>
  </div>
</template>
