<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { archive, finalRouteById, missionById } from "../data/archive";
import { useQueryField } from "../composables/useQueryField";
import SectionHeading from "../components/SectionHeading.vue";
import MissionArticle from "../components/MissionArticle.vue";
import EntityLinks from "../components/EntityLinks.vue";
import ReadingMode from "../components/ReadingMode.vue";
const route = useRoute();
const finalRoute = computed(() => finalRouteById(String(route.params.id))!);
const mode = useQueryField("mode");
const sections = computed(() => [
  {
    title: "共用前情：最后一次团结",
    intro:
      "Trey死亡、Robert第二次接管与老兵营地事件，把多年建设带到M59的分流点。",
    ids: ["M55", "M56", "M57", "M58", "M59"],
  },
  {
    title: `专属路线：${finalRoute.value.title}`,
    intro: finalRoute.value.summary,
    ids: finalRoute.value.missionIds,
  },
  {
    title: "共同归宿：统一组织结束",
    intro:
      "革命高点不同，组织最终覆灭的固定结果不变；居民生活与制度遗产仍有差异。",
    ids: ["M60"],
  },
  {
    title: "固定告别与相应个人尾声",
    intro:
      "E01固定。E02—E05是法律处境，E06—E07是社会身份，可按条件组合；E08是革命之后的世界。以下候选不是全部依次发生。",
    ids: archive.missions.filter((m) => m.type === "epilogue").map((m) => m.id),
  },
]);
</script>
<template>
  <SectionHeading
    :eyebrow="`FINAL ROUTE / ${finalRoute.id}`"
    :title="finalRoute.title"
    :english="finalRoute.titleEn"
    :intro="`革命高点：${finalRoute.peak}。${finalRoute.summary}`"
  />
  <nav class="storyline-switch" aria-label="切换终章路线">
    <RouterLink class="chip" to="/storylines">故事线目录</RouterLink
    ><RouterLink
      v-for="item in archive.routes"
      :key="item.id"
      class="chip"
      active-class="active"
      :to="`/routes/${item.id.toLowerCase()}`"
      >{{ item.id }} · {{ item.title }}</RouterLink
    >
  </nav>
  <div class="note">
    当前只阅读「{{
      finalRoute.title
    }}」。其他四条路线互斥；所有路线最后汇入M60，Simone存活，Robert在组织结束后赴好莱坞。
  </div>
  <EntityLinks :ids="finalRoute.antagonists" kind="character" /><ReadingMode />
  <div class="storyline-reading">
    <section
      v-for="section in sections"
      :key="section.title"
      class="storyline-stage"
    >
      <h2 class="section-head">{{ section.title }}</h2>
      <p class="storyline-context">{{ section.intro }}</p>
      <MissionArticle
        v-for="id in section.ids"
        :key="id"
        :mission="missionById(id)!"
        :outline="mode === 'outline'"
      />
    </section>
  </div>
  <div class="storyline-end">
    <RouterLink class="linked" to="/chapters/act-7">回到第七幕分支图</RouterLink
    ><RouterLink class="linked" to="/storylines">换一条故事线阅读</RouterLink>
  </div>
</template>
