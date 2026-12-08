<script setup lang="ts">
import { RouterLink } from "vue-router";
import { chapters, chapterPath, archive, assetUrl } from "../data/archive";
import { chapterArtFor } from "../data/chapter-art";
import SectionHeading from "../components/SectionHeading.vue";
import ArchiveStats from "../components/ArchiveStats.vue";
</script>
<template>
  <SectionHeading
    eyebrow="THE COMPLETE STORY / 逐幕剧情"
    title="从街头，到最后的革命"
    english="Chapters & Narrative"
    number="00"
    intro="序章、七幕与尾声各有独立地址。89个候选任务均含完整剧情、对白与收束。"
  /><ArchiveStats />
  <div class="note">
    新增场景与对白为V5.0扩写草案，保留最新Robert与Simone固定设定。历史原型与架空情节分开呈现。
  </div>
  <div>
    <RouterLink
      v-for="chapter in chapters"
      :key="chapter.id"
      class="chapter-card chapter-cover-card"
      :to="chapterPath(chapter.id)"
      ><img
        :src="assetUrl(chapterArtFor(chapter.id).artworks[0].src)"
        :alt="chapterArtFor(chapter.id).artworks[0].alt"
        width="480"
        height="270"
        loading="lazy"
        decoding="async"
      />
      <div>
        <div class="eyebrow">{{ chapter.label }} / {{ chapter.years }}</div>
        <h3>{{ chapter.title }} · {{ chapter.titleEn }}</h3>
        <p>{{ chapter.synopsis }}</p>
        <span>{{
          chapter.id === "VII"
            ? "展开革命分支图"
            : `阅读${archive.missions.filter((m) => m.actId === chapter.id && m.type !== "branch").length}个任务的完整剧情`
        }}</span>
      </div></RouterLink
    >
  </div>
</template>
