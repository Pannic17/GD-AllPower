<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { archive, missionById } from "../data/archive";
import MissionArticle from "./MissionArticle.vue";
import ChapterConcepts from "./ChapterConcepts.vue";
import type { Mission } from "../types/narrative";
const route = useRoute();
const router = useRouter();
const selected = ref("M59");
const activeRoute = ref("");
const zoom = ref(1);
const reader = ref<HTMLElement>();
const current = computed(() => missionById(selected.value)!);
interface Node {
  mission: Mission;
  x: number;
  y: number;
  route?: string;
}
const nodes = computed<Node[]>(() => [
  ...["M59", "M60", "M61", "M62", "M63"].map((id, i) => ({
    mission: missionById(id)!,
    x: 30 + i * 290,
    y: 30,
  })),
  ...archive.routes.flatMap((route, col) =>
    route.missionIds.map((id, row) => ({
      mission: missionById(id)!,
      x: 30 + col * 290,
      y: 240 + row * 110,
      route: route.id,
    })),
  ),
  { mission: missionById("M64")!, x: 610, y: 1000 },
  { mission: missionById("E01")!, x: 320, y: 1130 },
  { mission: missionById("E08")!, x: 900, y: 1130 },
]);
watch(
  () => route.hash,
  (hash) => {
    const node = nodes.value.find((item) => item.mission.id === hash.slice(1));
    if (!node) return;
    selected.value = node.mission.id;
    if (node.route) activeRoute.value = node.route;
  },
  { immediate: true },
);
const edges = computed(() => {
  const paths: { d: string; route?: string }[] = Array.from(
    { length: 4 },
    (_, i) => ({ d: `M${250 + i * 290} 64 H${320 + i * 290}` }),
  );
  for (const [col, route] of archive.routes.entries()) {
    const x = 140 + col * 290;
    paths.push({ d: `M1300 98 V140 H${x} V240`, route: route.id });
    for (let row = 0; row < route.missionIds.length - 1; row++)
      paths.push({
        d: `M${x} ${308 + row * 110} V${350 + row * 110}`,
        route: route.id,
      });
    paths.push({
      d: `M${x} ${308 + (route.missionIds.length - 1) * 110} V960 H720 V1000`,
      route: route.id,
    });
  }
  paths.push(
    { d: "M720 1068 V1100 H430 V1130" },
    { d: "M720 1100 H1010 V1130" },
  );
  return paths;
});
function select(id: string) {
  selected.value = id;
  const hash = "#" + id;
  if (route.hash === hash)
    reader.value?.scrollIntoView({ block: "start", behavior: "smooth" });
  else void router.replace({ query: route.query, hash });
}
function selectRoute(id: string) {
  if (route.hash) void router.replace({ query: route.query, hash: "" });
  activeRoute.value = id;
  selected.value = id
    ? archive.routes.find((r) => r.id === id)!.missionIds[0]
    : "M59";
}
</script>
<template>
  <slot :active-route="activeRoute" :select-route="selectRoute" />
  <div class="note">
    <strong>M63 分流：</strong
    >五条路线互斥，共21个候选分支，最后汇入M64。E01固定；E02—E07按法律处境与社会身份选择或组合，E08开启革命之后。
  </div>
  <div class="graph-controls">
    <div class="filter-row">
      <button
        class="chip"
        :class="{ active: !activeRoute }"
        @click="selectRoute('')"
      >
        全部路线</button
      ><button
        v-for="route in archive.routes"
        :key="route.id"
        class="chip"
        :class="{ active: activeRoute === route.id }"
        :aria-pressed="activeRoute === route.id"
        @click="selectRoute(route.id)"
      >
        {{ route.id }} · {{ route.title }}
      </button>
    </div>
    <div class="filter-row">
      <button
        class="chip"
        aria-label="缩小分支图"
        @click="zoom = Math.max(0.6, zoom - 0.2)"
      >
        −</button
      ><span aria-live="polite">{{ Math.round(zoom * 100) }}%</span
      ><button
        class="chip"
        aria-label="放大分支图"
        @click="zoom = Math.min(1.8, zoom + 0.2)"
      >
        ＋</button
      ><button class="chip" @click="zoom = 1">重置缩放</button>
    </div>
  </div>
  <div class="branch-scroll" tabindex="0" aria-label="可横向滚动的终章分支图">
    <svg
      class="branch-svg"
      viewBox="0 0 1450 1230"
      :style="{ width: `${1450 * zoom}px`, minWidth: '0' }"
      role="group"
      aria-label="第七幕：从M59到五条路线及共同尾声的剧情分支图"
    >
      <g class="graph-edges">
        <path
          v-for="(edge, i) in edges"
          :key="i"
          :d="edge.d"
          :class="{
            dim: activeRoute && edge.route && edge.route !== activeRoute,
          }"
        />
      </g>
      <text
        v-for="(route, col) in archive.routes"
        :key="route.id"
        :x="140 + col * 290"
        y="205"
        text-anchor="middle"
        class="graph-route-label"
      >
        {{ route.id }} · {{ route.title }}
      </text>
      <g
        v-for="node in nodes"
        :key="node.mission.id"
        class="graph-node"
        :class="{
          selected: selected === node.mission.id,
          dim: activeRoute && node.route && node.route !== activeRoute,
        }"
        role="button"
        tabindex="0"
        :aria-label="`${node.mission.id} ${node.mission.title}`"
        :aria-pressed="selected === node.mission.id"
        @click="select(node.mission.id)"
        @keydown.enter="select(node.mission.id)"
        @keydown.space.prevent="select(node.mission.id)"
      >
        <rect :x="node.x" :y="node.y" width="220" height="68" rx="3" />
        <text :x="node.x + 12" :y="node.y + 23" class="graph-id">
          {{ node.mission.id }}
        </text>
        <text :x="node.x + 12" :y="node.y + 48">{{ node.mission.title }}</text>
      </g>
    </svg>
  </div>
  <ChapterConcepts
    chapter-id="VII"
    routes
    :route-id="current.routeId || activeRoute"
    @select-route="selectRoute"
  />
  <section
    ref="reader"
    class="graph-reader"
    aria-live="polite"
    aria-label="当前选中任务的完整剧情"
  >
    <MissionArticle :mission="current" />
  </section>
</template>
