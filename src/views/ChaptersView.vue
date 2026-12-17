<script setup lang="ts">
import { chapters, chapterPath, chapterNumber, archive } from "../data/archive";
import { chapterArtFor } from "../data/chapter-art";
import SectionHeading from "../components/SectionHeading.vue";
import ArchiveStats from "../components/ArchiveStats.vue";
import NarrativePostcard from "../components/NarrativePostcard.vue";
</script>
<template>
  <SectionHeading
    eyebrow="THE COMPLETE STORY / 逐幕剧情"
    title="从街头，到最后的革命"
    english="Chapters & Narrative"
    number="D1"
    :intro="`序章、七幕与尾声各有独立地址。${archive.missions.length}个候选任务均含完整剧情、对白与收束。`"
  /><ArchiveStats />
  <div class="note">
    新增场景与对白为V5.0扩写草案，保留最新Robert与Simone固定设定。历史原型与架空情节分开呈现。
  </div>
  <div class="narrative-postcards" aria-label="逐幕剧情概览">
    <NarrativePostcard
      v-for="(chapter, index) in chapters"
      :key="chapter.id"
      class="chapter-card"
      :to="chapterPath(chapter.id)"
      :art="chapterArtFor(chapter.id).artworks[0]"
      :number="chapterNumber(chapter.id)"
      :label="`${chapter.label} / ${chapter.years}`"
      :title="chapter.title"
      :subtitle="chapter.titleEn"
      :summary="chapter.synopsis"
      :index="index"
      :cta="
        chapter.id === 'VII'
          ? '展开革命分支图'
          : `阅读${archive.missions.filter((m) => m.actId === chapter.id && m.type !== 'branch').length}个任务的完整剧情`
      "
    />
  </div>
</template>
