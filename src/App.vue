<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from "vue-router";
import DetailDialog from "./components/DetailDialog.vue";
import ConceptLightbox from "./components/ConceptLightbox.vue";
import SidebarNavigation from "./components/SidebarNavigation.vue";
const route = useRoute();
</script>

<template>
  <a
    class="skip-link"
    href="#content"
    @click.prevent="($refs.main as HTMLElement).focus()"
    >跳到正文</a
  >
  <SidebarNavigation />
  <div
    class="workspace"
    :class="{
      'simone-editorial': route.path === '/protagonist',
      'place-editorial':
        route.path === '/city' ||
        route.path.startsWith('/districts') ||
        route.path === '/map' ||
        route.path === '/parties' ||
        route.path === '/rainbow-coalition' ||
        route.path === '/overview' ||
        route.path.startsWith('/gameplay'),
    }"
  >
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
  <ConceptLightbox />
</template>
