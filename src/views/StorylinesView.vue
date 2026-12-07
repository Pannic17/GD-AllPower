<script setup lang="ts">
import { RouterLink } from "vue-router";
import { archive } from "../data/archive";
import SectionHeading from "../components/SectionHeading.vue";
import RouteCards from "../components/RouteCards.vue";
</script>
<template>
  <SectionHeading
    eyebrow="STORY THREADS / 按故事线阅读"
    title="同一座城市，七条道路"
    english="Storylines"
    number="08"
    intro="跟随人物与主题跨越篇章，连续阅读每条线的起因、转折和最终去向。"
  />
  <div class="note">
    七条人物／主题线相互交叉，共用任务表示交汇；五条终章路线彼此互斥。
  </div>
  <div class="storyline-grid">
    <RouterLink
      v-for="line in archive.storylines"
      :key="line.id"
      class="storyline-card"
      :to="`/storylines/${line.slug}`"
      ><div class="eyebrow">
        {{ line.id }} / {{ line.stages.length }} 个阶段 /
        {{ line.stages.flatMap((s) => s.missionIds).length }} 个关联任务
      </div>
      <h2>{{ line.title }}</h2>
      <h3>{{ line.subtitle }}</h3>
      <p>{{ line.opening }}</p>
      <div class="storyline-mini-flow">
        <span v-for="stage in line.stages" :key="stage.id">{{
          stage.title
        }}</span>
      </div>
      <span class="storyline-read">沿这条故事线阅读</span></RouterLink
    >
  </div>
  <h2 class="section-head">五条终章，各自一页</h2>
  <p>每条路线从M55—M59的共用前情开始，接专属任务，再汇入M60与相应尾声。</p>
  <RouteCards />
</template>
