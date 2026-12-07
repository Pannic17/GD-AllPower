<script setup lang="ts">
import { computed, ref, onMounted, watch, nextTick } from "vue";
import { characterById, assetUrl } from "../data/archive";
import { profileById, relationshipTypes } from "../data/people";
import type { NarrativeData } from "../types/narrative";
const props = defineProps<{
  personId: string;
  relations: NarrativeData["relationships"];
}>();
const graphViewport = ref<HTMLDivElement>();
async function centerGraph() {
  await nextTick();
  const el = graphViewport.value;
  if (el) el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
}
onMounted(centerGraph);
watch([() => props.personId, () => props.relations], centerGraph, {
  flush: "post",
});
const emit = defineEmits<{ select: [id: string] }>();
const neighbors = computed(() =>
  [
    ...new Set(
      props.relations
        .flatMap((r) => [r.from, r.to])
        .filter((id) => id !== props.personId),
    ),
  ].map((id, index, all) => {
    const angle = (index * Math.PI * 2) / all.length - Math.PI / 2;
    return {
      id,
      x: 500 + Math.cos(angle) * 370,
      y: 335 + Math.sin(angle) * 220,
      person: characterById(id)!,
      profile: profileById(id)!,
      relation: props.relations.find((r) => r.from === id || r.to === id)!,
    };
  }),
);
const center = computed(() => ({
  person: characterById(props.personId)!,
  profile: profileById(props.personId)!,
}));
function names(name: string) {
  const words = name.split(" ");
  return words.length > 2
    ? [words.slice(0, -1).join(" "), words.at(-1)]
    : [name];
}
</script>
<template>
  <div
    ref="graphViewport"
    class="relations-graph-scroll"
    tabindex="0"
    aria-label="可横向滚动的人物关系图"
  >
    <svg
      class="relations-graph"
      viewBox="0 0 1000 680"
      role="group"
      :aria-label="`${center.person.name}的人物关系图`"
    >
      <title>{{ center.person.name }}的局部关系图</title>
      <desc>
        选择外围人物可进入对方的人物档案与关系。关系类型和说明在图下方以文字完整列出。
      </desc>
      <defs>
        <clipPath id="relation-center-clip">
          <circle cx="500" cy="335" r="56" />
        </clipPath>
        <clipPath
          v-for="node in neighbors"
          :id="`relation-clip-${node.id}`"
          :key="node.id"
        >
          <circle :cx="node.x" :cy="node.y" r="38" />
        </clipPath>
      </defs>
      <g
        v-for="node in neighbors"
        :key="`edge-${node.id}`"
        :class="`relations-edge ${node.relation.type}`"
      >
        <line x1="500" y1="335" :x2="node.x" :y2="node.y" />
        <title>
          {{ node.relation.label }} /
          {{ relationshipTypes[node.relation.type] }}
        </title>
      </g>
      <g
        v-for="node in neighbors"
        :key="node.id"
        class="relations-node"
        :data-faction="node.profile.factionId"
        role="button"
        tabindex="0"
        :aria-label="`阅读${node.person.name}的人物档案与关系`"
        @click="emit('select', node.id)"
        @keydown.enter.prevent="emit('select', node.id)"
        @keydown.space.prevent="emit('select', node.id)"
      >
        <title>{{ node.person.name }}：{{ node.relation.label }}</title>
        <circle :cx="node.x" :cy="node.y" r="41" />
        <image
          :href="assetUrl(node.profile.portrait.src)"
          :x="node.x - 38"
          :y="node.y - 47"
          width="76"
          height="102"
          preserveAspectRatio="xMidYMid slice"
          :clip-path="`url(#relation-clip-${node.id})`"
        />
        <text :x="node.x" :y="node.y + 60" text-anchor="middle">
          <tspan
            v-for="(name, i) in names(node.person.name)"
            :key="i"
            :x="node.x"
            :dy="i ? 19 : 0"
          >
            {{ name }}
          </tspan>
        </text>
      </g>
      <g class="relations-center" :data-faction="center.profile.factionId">
        <circle cx="500" cy="335" r="61" />
        <image
          :href="assetUrl(center.profile.portrait.src)"
          x="444"
          y="263"
          width="112"
          height="150"
          preserveAspectRatio="xMidYMid slice"
          clip-path="url(#relation-center-clip)"
        />
        <text x="500" y="425" text-anchor="middle">
          {{ center.person.name }}
        </text>
        <text
          class="relations-center-note"
          x="500"
          y="450"
          text-anchor="middle"
        >
          {{ neighbors.length }} 位关联人物
        </text>
      </g>
    </svg>
  </div>
</template>
