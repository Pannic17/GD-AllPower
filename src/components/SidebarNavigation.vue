<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import {
  chapters,
  chapterPath,
  chapterNumber,
  assetUrl,
} from "../data/archive";
import {
  navigationGroups,
  navigationItemActive,
  navigationForPath,
} from "../data/navigation";
import { factionAtlas, factionPath } from "../data/factions";

const route = useRoute();
const mobileOpen = ref(false);
const menuButton = ref<HTMLButtonElement>();
const expandedGroups = ref(
  navigationGroups.filter((group) => !group.disabled).map((group) => group.id),
);
const current = computed(() => navigationForPath(route.path));
function toggleGroup(id: string, event: Event) {
  const open = (event.target as HTMLDetailsElement).open;
  expandedGroups.value = open
    ? [...new Set([...expandedGroups.value, id])]
    : expandedGroups.value.filter((value) => value !== id);
}
function closeMenu() {
  mobileOpen.value = false;
  menuButton.value?.focus();
}
watch(
  () => route.path,
  (path) => {
    mobileOpen.value = false;
    const item = navigationForPath(path);
    if (item && !expandedGroups.value.includes(item.id[0]!))
      expandedGroups.value.push(item.id[0]!);
  },
);
</script>
<template>
  <aside class="sidebar">
    <div class="sidebar-brand-row">
      <RouterLink class="brand" to="/chapters">
        <span>ALL<br />POWER<span class="brand-dot">.</span></span>
        <small>THE PEOPLE'S STREETS</small>
      </RouterLink>
      <button
        ref="menuButton"
        class="mobile-navigation-toggle"
        :aria-expanded="mobileOpen"
        aria-controls="nav"
        @click="mobileOpen = !mobileOpen"
      >
        {{ mobileOpen ? "收起栏目 ×" : "浏览栏目 ☰" }}
      </button>
    </div>
    <div class="edition">美国篇 <span>VOL. 05 / 1963—1972</span></div>
    <p class="mobile-current-section">
      {{ current?.id }} · {{ current?.label || "ALL POWER" }}
    </p>
    <nav
      id="nav"
      class="main-navigation"
      :class="{ 'mobile-open': mobileOpen }"
      aria-label="主要栏目"
      @keydown.esc="closeMenu"
    >
      <template v-for="group in navigationGroups" :key="group.id">
        <div
          v-if="group.disabled"
          class="navigation-group navigation-group-placeholder"
          :data-navigation-group="group.id"
          role="group"
          :aria-label="`${group.id} ${group.label}`"
          aria-disabled="true"
        >
          <div class="navigation-group-heading">
            <span class="navigation-group-letter">{{ group.id }}</span>
            <span>{{ group.label }}</span>
          </div>
        </div>
        <details
          v-else
          class="navigation-group"
          :data-navigation-group="group.id"
          :open="expandedGroups.includes(group.id)"
          @toggle="toggleGroup(group.id, $event)"
        >
          <summary
            class="navigation-group-heading"
            :class="{
              'group-active': group.items.some((item) =>
                navigationItemActive(item, route.path),
              ),
            }"
          >
            <span class="navigation-group-letter">{{ group.id }}</span>
            <span>{{ group.label }}</span><span
              class="navigation-chevron"
              aria-hidden="true"
              >⌄</span
            >
          </summary>
          <div class="navigation-group-items">
            <div
              v-for="item in group.items"
              :key="item.id"
              class="navigation-entry"
            >
              <RouterLink
                :to="item.path"
                class="nav-item"
                :data-navigation-item="item.id"
                :class="{ active: navigationItemActive(item, route.path) }"
                :aria-current="route.path === item.path ? 'page' : undefined"
                ><span>{{ item.id }}</span
                ><span>{{ item.label }}</span></RouterLink
              >
              <details
                v-if="item.id === 'D1'"
                class="chapter-quick-navigation"
                :open="route.path.startsWith('/chapters/')"
              >
                <summary>章节快捷入口</summary>
                <nav id="chapters" aria-label="章节导航">
                  <RouterLink
                    v-for="chapter in chapters"
                    :key="chapter.id"
                    :to="chapterPath(chapter.id)"
                    class="chapter-item"
                    active-class="active"
                    :aria-current="
                      route.path === chapterPath(chapter.id)
                        ? 'page'
                        : undefined
                    "
                    :aria-label="`${chapterNumber(chapter.id)} · ${chapter.label} · ${chapter.title}`"
                    ><span class="chapter-number">{{
                      chapterNumber(chapter.id)
                    }}</span
                    ><span>{{ chapter.title }}</span></RouterLink
                  >
                </nav>
              </details>
              <details
                v-if="item.id === 'C2'"
                class="faction-quick-navigation"
                :open="route.path.startsWith('/factions/')"
              >
                <summary>势力快捷入口</summary>
                <nav aria-label="势力导航">
                  <RouterLink
                    v-for="faction in factionAtlas.entries"
                    :key="faction.id"
                    :to="factionPath(faction.id)"
                    class="faction-nav-item"
                    :style="{ '--institution-color': faction.color.hex }"
                    active-class="active"
                    :aria-current="
                      route.path === factionPath(faction.id)
                        ? 'page'
                        : undefined
                    "
                    :aria-label="`阅读势力档案：${faction.name}`"
                    ><span
                      class="faction-navigation-dot"
                      aria-hidden="true"
                    ></span
                    ><span>{{ faction.name }}</span></RouterLink
                  >
                </nav>
              </details>
            </div>
          </div>
        </details>
      </template>
    </nav>
    <div class="sidebar-footer">
      <span class="stamp">FICTIONAL HISTORY</span>
      <p>新迦太基 · 哥伦比亚州<br />架空故事 / 历史原型另列</p>
      <a :href="assetUrl('ALL_POWER_Narrative_Bible_V5.md')" download
        >下载完整剧情文档</a
      >
    </div>
  </aside>
</template>
