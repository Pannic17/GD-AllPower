<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { archive, characterById, normalize } from "../data/archive";
import {
  peopleData,
  profileById,
  characterPath,
  relationshipTypes,
} from "../data/people";
import { useQueryField } from "../composables/useQueryField";
import SectionHeading from "../components/SectionHeading.vue";
import PeopleNav from "../components/PeopleNav.vue";
import RelationsGraph from "../components/RelationsGraph.vue";
import CharacterPortrait from "../components/CharacterPortrait.vue";
const router = useRouter();
function reset() {
  void router.replace({ path: "/relationships", query: { person: "all" } });
}
const person = useQueryField("person", "C05"),
  type = useQueryField("type"),
  faction = useQueryField("faction"),
  q = useQueryField("q");
const validPerson = computed(() => characterById(person.value));
const relations = computed(() =>
  archive.relationships.filter(
    (r) =>
      (person.value === "all" ||
        r.from === person.value ||
        r.to === person.value) &&
      (!type.value || r.type === type.value) &&
      (!faction.value ||
        [r.from, r.to].some(
          (id) => profileById(id)?.factionId === faction.value,
        )) &&
      normalize(
        [
          characterById(r.from)?.name,
          characterById(r.to)?.name,
          r.label,
          r.note,
        ].join(" "),
      ).includes(normalize(q.value.trim())),
  ),
);
</script>
<template>
  <SectionHeading
    eyebrow="E / CONNECTIONS & CONFLICTS"
    title="人与人之间，权力如何流动"
    english="Relationships"
    number="E"
    intro="26条既有关系记录。选择人物查看局部图谱，再沿亲属、合作、指挥、冲突或背叛阅读。"
  /><PeopleNav />
  <div class="note">
    关系图包含剧情剧透。合作不等于隶属，跨机构联系不构成统一命令链；R5等候选路线的关系以文字说明为准。
  </div>
  <div class="toolbar relations-toolbar">
    <select v-model="person" aria-label="选择关系中心人物">
      <option value="all">全部关系记录</option>
      <optgroup
        v-for="group in peopleData.factions"
        :key="group.id"
        :label="group.title"
      >
        <option
          v-for="p in archive.characters.filter(
            (c) => profileById(c.id)?.factionId === group.id,
          )"
          :key="p.id"
          :value="p.id"
        >
          {{ p.name }}
        </option>
      </optgroup></select
    ><select v-model="type" aria-label="筛选关系类型">
      <option value="">全部关系类型</option>
      <option v-for="(label, id) in relationshipTypes" :key="id" :value="id">
        {{ label }}
      </option></select
    ><select v-model="faction" aria-label="筛选关系派系">
      <option value="">全部派系与群体</option>
      <option
        v-for="group in peopleData.factions"
        :key="group.id"
        :value="group.id"
      >
        {{ group.title }}
      </option></select
    ><label class="search"
      ><input
        v-model="q"
        aria-label="搜索人物关系"
        placeholder="搜索姓名、关系或剧情关键词…"
    /></label>
  </div>
  <p role="status">
    显示 {{ relations.length }} / {{ archive.relationships.length }} 条关系
  </p>
  <RelationsGraph
    v-if="validPerson && relations.length"
    :person-id="validPerson.id"
    :relations="relations"
    @select="person = $event"
  />
  <div v-else-if="person === 'all'" class="relations-overview">
    <p>当前浏览全部关系。选择人物，可展开以其为中心的图谱。</p>
    <button
      v-for="id in ['C05', 'C01', 'C02', 'C14', 'C30', 'C06']"
      :key="id"
      class="chip"
      @click="person = id"
    >
      {{ characterById(id)?.name }}
    </button>
  </div>
  <div class="relations-key">
    <span v-for="(label, id) in relationshipTypes" :key="id" :class="String(id)"
      ><i />{{ label }}</span
    >
  </div>
  <p class="people-draft-note">
    图中的颜色区分关系性质与人物所属群体，不表示善恶或历史责任。指挥方向与合作边界请阅读下方记录。
  </p>
  <div class="relationship-records">
    <article
      v-for="relation in relations"
      :key="relation.id"
      class="relationship-record"
    >
      <p class="eyebrow">
        {{ relation.id }} / {{ relationshipTypes[relation.type] }}
      </p>
      <div class="relationship-pair">
        <template v-for="(id, index) in [relation.from, relation.to]" :key="id"
          ><span v-if="index" class="relationship-arrow">{{
            relation.type === "command" ? "→" : "↔"
          }}</span
          ><RouterLink
            :to="characterPath(id)"
            :data-faction="profileById(id)!.factionId"
            ><CharacterPortrait :id="id" /><span>{{
              characterById(id)?.name
            }}</span></RouterLink
          ></template
        >
      </div>
      <h2>{{ relation.label }}</h2>
      <p>{{ relation.note }}</p>
    </article>
  </div>
  <div v-if="!relations.length" class="empty">
    没有符合条件的固定关系记录。<button class="reset" @click="reset">
      查看全部关系
    </button>
  </div>
</template>
