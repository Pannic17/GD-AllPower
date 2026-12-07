<script setup lang="ts">
import { computed, ref, watch, nextTick } from "vue";
import { RouterLink } from "vue-router";
import {
  archive,
  missionById,
  characterById,
  historyById,
  chapterPath,
  typeNames,
} from "../data/archive";
import { useDetail } from "../composables/useDetail";
import MissionArticle from "./MissionArticle.vue";
import EntityLinks from "./EntityLinks.vue";
const { selected, close, open } = useDetail();
const dialog = ref<HTMLDialogElement>();
const task = computed(() =>
  selected.value?.kind === "mission"
    ? missionById(selected.value.id)
    : undefined,
);
const person = computed(() =>
  selected.value?.kind === "character"
    ? characterById(selected.value.id)
    : undefined,
);
const event = computed(() =>
  selected.value?.kind === "history"
    ? historyById(selected.value.id)
    : undefined,
);
const relations = computed(() =>
  archive.relationships.filter(
    (r) => r.from === person.value?.id || r.to === person.value?.id,
  ),
);
const nodes = computed(() =>
  relations.value.slice(0, 8).map((relation, i, all) => {
    const angle = (i * Math.PI * 2) / all.length - Math.PI / 2;
    const id = relation.from === person.value?.id ? relation.to : relation.from;
    return {
      ...relation,
      id,
      name: characterById(id)?.name,
      x: 320 + Math.cos(angle) * 225,
      y: 190 + Math.sin(angle) * 140,
    };
  }),
);
watch(
  selected,
  async (value) => {
    await nextTick();
    if (value && dialog.value && !dialog.value.open) dialog.value.showModal();
    if (!value && dialog.value?.open) dialog.value.close();
  },
  { immediate: true, flush: "post" },
);
function backdrop(event: MouseEvent) {
  if (event.target !== dialog.value) return;
  const rect = dialog.value.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    close();
}
</script>
<template>
  <dialog
    ref="dialog"
    aria-labelledby="detail-title"
    @cancel.prevent="close"
    @click="backdrop"
  >
    <button class="close-dialog" aria-label="关闭详情" autofocus @click="close">
      ×
    </button>
    <template v-if="task"
      ><div class="eyebrow">{{ task.id }} / {{ typeNames[task.type] }}</div>
      <h2 id="detail-title">{{ task.title }}</h2>
      <RouterLink
        class="linked"
        :to="{
          path: chapterPath(task.actId),
          hash: task.type === 'branch' ? undefined : `#${task.id}`,
        }"
        >到所属篇章阅读</RouterLink
      ><MissionArticle :mission="task" :anchored="false"
    /></template>
    <template v-else-if="person"
      ><div class="eyebrow">
        {{ person.id }} / 虚构人物 / {{ person.faction }}
      </div>
      <h2 id="detail-title">{{ person.name }}</h2>
      <dl class="facts">
        <dt>游戏职务</dt>
        <dd>{{ person.role }}</dd>
        <dt>历史参考</dt>
        <dd>{{ person.prototype }}</dd>
      </dl>
      <p>{{ person.description }}</p>
      <div class="note">
        该人物为虚构或综合改编；游戏职务、行为与责任不等于历史原型的真实经历。
      </div>
      <svg
        v-if="nodes.length"
        class="relation-svg"
        viewBox="0 0 640 380"
        role="img"
        :aria-label="`${person.name}的人物关系图`"
      >
        <g v-for="node in nodes" :key="node.id">
          <line x1="320" y1="190" :x2="node.x" :y2="node.y" />
          <text
            class="edge-label"
            :x="(320 + node.x) / 2"
            :y="(190 + node.y) / 2 - 8"
            text-anchor="middle"
          >
            {{ node.label }}
          </text>
          <g
            role="button"
            tabindex="0"
            :aria-label="`查看${node.name}`"
            @click="open('character', node.id)"
            @keydown.enter="open('character', node.id)"
            @keydown.space.prevent="open('character', node.id)"
          >
            <circle :cx="node.x" :cy="node.y" r="26" />
            <text :x="node.x" :y="node.y + 43" text-anchor="middle">
              {{ node.name }}
            </text>
          </g>
        </g>
        <circle class="center" cx="320" cy="190" r="37" />
        <text x="320" y="244" text-anchor="middle">{{ person.name }}</text>
      </svg>
      <ul class="relation-list">
        <li v-for="relation in relations" :key="relation.id">
          <EntityLinks
            :ids="[relation.from === person.id ? relation.to : relation.from]"
            kind="character"
          />
          · {{ relation.label }}
          <p>{{ relation.note }}</p>
        </li>
      </ul>
      <h3>关联任务</h3>
      <EntityLinks :ids="person.missionIds" kind="mission" />
    </template>
    <template v-else-if="event"
      ><div class="eyebrow">{{ event.id }} / 历史映射</div>
      <h2 id="detail-title">{{ event.title }}</h2>
      <dl class="facts">
        <dt>实际年份</dt>
        <dd>{{ event.actualYears }}</dd>
        <dt>改编方式</dt>
        <dd>{{ event.adaptation }}</dd>
      </dl>
      <p>{{ event.note }}</p>
      <h3>对应游戏任务</h3>
      <EntityLinks :ids="event.missionIds" kind="mission" />
      <h3>参考来源</h3>
      <template
        v-for="source in archive.sources.filter((s) =>
          event?.sourceIds.includes(s.id),
        )"
        :key="source.id"
        ><a
          class="source-link"
          :href="source.url"
          target="_blank"
          rel="noopener noreferrer"
          >{{ source.title }}</a
        >
        <p>{{ source.note }}</p></template
      >
      <p v-if="!event.sourceIds.length">
        本条保留为开发参考，仍需进一步史学核验。
      </p></template
    >
    <template v-else
      ><h2 id="detail-title">未找到该档案</h2>
      <p>链接中的编号无效，请关闭后选择其他条目。</p></template
    >
  </dialog>
</template>
