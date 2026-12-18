<script setup lang="ts">
import { chapters, chapterPath, chapterNumber, archive } from "../data/archive";
import { guides } from "../data/chapter-guides";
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
    >
      <div class="diagram-preview">
        <svg
          width="34"
          height="26"
          viewBox="0 0 34 26"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
          aria-hidden="true"
        >
          <g v-if="guides[chapter.id].layout === 'network'">
            <path d="M5 4 29 22M5 22 29 4" />
            <circle
              v-for="(pt, i) in [
                [5, 4],
                [29, 4],
                [5, 22],
                [29, 22],
                [17, 13],
              ]"
              :key="i"
              :cx="pt[0]"
              :cy="pt[1]"
              :r="i === 4 ? 4 : 2.5"
            />
          </g>
          <g v-else-if="guides[chapter.id].layout === 'chain'">
            <path d="M5 19H12V7H29" />
            <circle cx="5" cy="19" r="3" />
            <circle cx="12" cy="7" r="3" />
            <circle cx="29" cy="7" r="3" />
          </g>
          <g v-else-if="guides[chapter.id].layout === 'routes'">
            <path d="M4 13 17 4 30 13 17 22ZM4 13H30" />
            <circle cx="4" cy="13" r="3" />
            <circle cx="17" cy="4" r="2.5" />
            <circle cx="17" cy="13" r="2.5" />
            <circle cx="17" cy="22" r="2.5" />
            <circle cx="30" cy="13" r="3" />
          </g>
          <path v-else d="M3 4H31V22H3ZM3 10H31M3 16H31M17 4V22" />
        </svg>
        <span
          ><b>互动图解 · {{ guides[chapter.id].kind }}</b
          >{{ guides[chapter.id].title }}</span
        >
      </div>
    </NarrativePostcard>
  </div>
</template>
<style scoped>
.diagram-preview {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  font-size: 13px;
  color: var(--text);
}
.diagram-preview svg {
  color: var(--accent);
  flex-shrink: 0;
}
.diagram-preview circle {
  fill: var(--page);
}
.diagram-preview b {
  display: block;
  font-size: 11px;
  color: var(--accent);
  letter-spacing: 0.08em;
  font-weight: 600;
}
</style>
