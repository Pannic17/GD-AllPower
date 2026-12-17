<script setup lang="ts">
import { computed } from "vue";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { archive, assetUrl } from "../data/archive";
import documentMarkdown from "../../ALL_POWER_Narrative_Bible_V5.md?raw";
import SectionHeading from "../components/SectionHeading.vue";
const documentHtml = computed(() =>
  DOMPurify.sanitize(marked.parse(documentMarkdown, { async: false }) as string)
    .replaceAll(
      'src="public/',
      `loading="lazy" decoding="async" width="1600" height="900" src="${assetUrl("")}`,
    )
    .replace(/href="#([^"]+)"/g, 'href="#/document#doc-$1"')
    .replace(/id="([^"]+)"/g, 'id="doc-$1"'),
);
function print() {
  window.print();
}
</script>
<template>
  <SectionHeading
    eyebrow="THE NARRATIVE BIBLE / 完整叙事"
    title="剧情文档"
    english="Narrative Bible V5.0"
    number="E2"
    :intro="`完整人物设定、${archive.missions.length}个候选任务、逐任务剧情扩写与历史索引。`"
  />
  <div class="filter-row">
    <a
      class="linked"
      :href="assetUrl('ALL_POWER_Narrative_Bible_V5.md')"
      download
      >下载完整Markdown</a
    ><a class="linked" :href="assetUrl('ALL_POWER_Foundations.md')" download
      >下载基础文档</a
    ><a
      class="linked"
      :href="assetUrl('ALL_POWER_Gameplay_Systems_V1.md')"
      download
      >下载资源机制提案</a
    ><a
      class="linked"
      :href="assetUrl('ALL_POWER_Simone_Character_Design.md')"
      download
      >下载主角视觉设计规范</a
    ><button class="print-button" @click="print">打印 / 保存PDF</button>
  </div>
  <div class="story document-body" v-html="documentHtml"></div>
</template>
<style scoped>
.document-body :deep(img) {
  display: block;
  max-width: min(100%, 900px);
  height: auto;
}
</style>
