<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from "vue-router";
import { chapters, chapterPath, assetUrl } from "./data/archive";
import DetailDialog from "./components/DetailDialog.vue";
const route = useRoute();
const navigation = [
  ["/chapters", "逐幕剧情", "00"],
  ["/city", "城市介绍", "09"],
  ["/districts", "地区介绍", "10"],
  ["/map", "模拟城市地图", "11"],
  ["/storylines", "按故事线阅读", "08"],
  ["/missions", "任务档案", "01"],
  ["/overview", "故事与固定设定", "02"],
  ["/characters", "人物与关系", "03"],
  ["/leadership", "领导权更迭", "04"],
  ["/history", "历史映射", "05"],
  ["/endings", "终章与尾声", "06"],
  ["/document", "完整剧情文档", "07"],
];
function active(path: string) {
  return (
    route.path.startsWith(path) ||
    (path === "/storylines" && route.path.startsWith("/routes"))
  );
}
</script>

<template>
  <a
    class="skip-link"
    href="#content"
    @click.prevent="($refs.main as HTMLElement).focus()"
    >跳到正文</a
  >
  <aside class="sidebar">
    <RouterLink class="brand" to="/chapters"
      ><span>ALL<br />POWER<span class="brand-dot">.</span></span
      ><small>THE PEOPLE’S STREETS</small></RouterLink
    >
    <div class="edition">美国篇 <span>VOL. 05 / 1963—1972</span></div>
    <nav id="nav" aria-label="主要栏目">
      <RouterLink
        v-for="[path, label, number] in navigation"
        :key="path"
        :to="path"
        class="nav-item"
        :class="{ active: active(path) }"
        :aria-current="active(path) ? 'page' : undefined"
        ><span>{{ number }}</span
        ><span>{{ label }}</span></RouterLink
      >
    </nav>
    <div class="nav-label">CHAPTERS / 剧情章节</div>
    <nav id="chapters" aria-label="章节导航">
      <RouterLink
        v-for="chapter in chapters"
        :key="chapter.id"
        :to="chapterPath(chapter.id)"
        class="chapter-item"
        active-class="active"
        >{{ chapter.label }} · {{ chapter.title }}</RouterLink
      >
    </nav>
    <div class="sidebar-footer">
      <span class="stamp">FICTIONAL HISTORY</span>
      <p>新迦太基 · 哥伦比亚州<br />架空故事 / 历史原型另列</p>
      <a :href="assetUrl('ALL_POWER_Narrative_Bible_V5.md')" download
        >下载完整剧情文档</a
      >
    </div>
  </aside>
  <div class="workspace">
    <header class="topbar">
      <span>叙事研究档案 / NARRATIVE ARCHIVE</span
      ><span>V5.0 <b>1963—1972</b></span>
    </header>
    <main id="content" ref="main" tabindex="-1"><RouterView /></main>
    <footer class="page-footer">
      <span>© 2026 Pannic17 · 保留所有权利</span
      ><span
        >原创剧情未经书面授权不得复制、改编或再发布 ·
        <RouterLink to="/license">版权与使用限制</RouterLink></span
      >
    </footer>
  </div>
  <DetailDialog />
</template>
