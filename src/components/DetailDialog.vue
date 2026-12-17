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
import CharacterPortrait from "./CharacterPortrait.vue";
import { characterPath, characterRelationsPath } from "../data/people";
import HistoryRecord from "./HistoryRecord.vue";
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
watch(
  selected,
  async (value) => {
    await nextTick();
    if (value && dialog.value) {
      if (!dialog.value.open) dialog.value.showModal();
      dialog.value.scrollTop = 0;
    }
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
      <div class="character-quick-links">
        <RouterLink class="linked" :to="characterPath(person.id)"
          >阅读完整人物档案 ↗</RouterLink
        ><RouterLink class="linked" :to="characterRelationsPath(person.id)"
          >人物关系 {{ relations.length }} ↗</RouterLink
        >
      </div>
      <CharacterPortrait class="character-quick-portrait" :id="person.id" />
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
      <h3>关联任务</h3>
      <EntityLinks :ids="person.missionIds" kind="mission" />
    </template>
    <HistoryRecord v-else-if="event" :event="event" modal />
    <template v-else
      ><h2 id="detail-title">未找到该档案</h2>
      <p>链接中的编号无效，请关闭后选择其他条目。</p></template
    >
  </dialog>
</template>
