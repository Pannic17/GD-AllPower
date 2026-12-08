<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { archive, chapterBySlug } from "../data/archive";
import SectionHeading from "../components/SectionHeading.vue";
import ChapterNav from "../components/ChapterNav.vue";
import MissionArticle from "../components/MissionArticle.vue";
import BranchGraph from "../components/BranchGraph.vue";
import ChapterConcepts from "../components/ChapterConcepts.vue";
const route = useRoute();
const chapter = computed(() => chapterBySlug(String(route.params.slug))!);
const tasks = computed(() =>
  archive.missions.filter(
    (m) => m.actId === chapter.value.id && m.type !== "branch",
  ),
);
</script>
<template>
  <SectionHeading
    :eyebrow="`${chapter.label} / ${chapter.years}`"
    :title="chapter.title"
    :english="chapter.titleEn"
    :intro="chapter.synopsis"
  /><ChapterNav /><ChapterConcepts :chapter-id="chapter.id" /><template
    v-if="chapter.id === 'VII'"
    ><BranchGraph :key="chapter.id" /></template
  ><template v-else
    ><div v-if="chapter.id === 'E'" class="note">
      E01为Robert固定归宿；其余为候选个人结局，按条件选择或组合。所有路线Simone必然存活。
    </div>
    <nav class="mission-toc" aria-label="本篇任务">
      <RouterLink
        v-for="task in tasks"
        :key="task.id"
        :to="{ path: route.path, hash: `#${task.id}` }"
        >{{ task.id }} · {{ task.title }}</RouterLink
      >
    </nav>
    <MissionArticle v-for="task in tasks" :key="task.id" :mission="task"
  /></template>
</template>
