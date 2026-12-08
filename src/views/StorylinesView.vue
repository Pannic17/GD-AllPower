<script setup lang="ts">
import { archive } from "../data/archive";
import { storylineArtFor } from "../data/storyline-art";
import SectionHeading from "../components/SectionHeading.vue";
import RouteCards from "../components/RouteCards.vue";
import NarrativePostcard from "../components/NarrativePostcard.vue";
</script>
<template>
  <SectionHeading
    eyebrow="STORY THREADS / 不同故事线"
    title="同一座城市，七条道路"
    english="Storylines"
    number="D2"
    intro="跟随人物与主题跨越篇章，连续阅读每条线的起因、转折和最终去向。"
  />
  <div class="note">
    七条人物／主题线相互交叉，共用任务表示交汇；五条终章路线彼此互斥。
  </div>
  <div class="storyline-grid narrative-postcards" aria-label="不同故事线概览">
    <NarrativePostcard
      v-for="(line, index) in archive.storylines"
      :key="line.id"
      class="storyline-card"
      :to="`/storylines/${line.slug}`"
      :art="storylineArtFor(line.id).artworks[0]"
      :number="String(index + 1).padStart(2, '0')"
      :label="`${line.id} / ${line.stages.length} 个阶段 / ${line.stages.flatMap((s) => s.missionIds).length} 个关联任务`"
      :title="line.title"
      :subtitle="line.subtitle"
      :summary="line.opening"
      :index="index"
      cta="沿这条故事线阅读"
    >
      <div class="storyline-mini-flow">
        <span v-for="stage in line.stages" :key="stage.id">{{
          stage.title
        }}</span>
      </div>
    </NarrativePostcard>
  </div>
  <h2 class="section-head">五条终章，各自一页</h2>
  <p>每条路线从M55—M59的共用前情开始，接专属任务，再汇入M60与相应尾声。</p>
  <RouteCards />
</template>
