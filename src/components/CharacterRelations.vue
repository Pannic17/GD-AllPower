<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRouter, useRoute } from "vue-router";
import { characterById, normalize } from "../data/archive";
import {
  peopleData,
  profileById,
  relationsFor,
  relationshipTypes,
  characterRelationsPath,
} from "../data/people";
import { useQueryField } from "../composables/useQueryField";
import RelationsGraph from "./RelationsGraph.vue";
import CharacterPortrait from "./CharacterPortrait.vue";
const props = defineProps<{ personId: string }>();
const router = useRouter(),
  route = useRoute();
const type = useQueryField("relationType"),
  faction = useQueryField("relationFaction"),
  q = useQueryField("relationQ");
const person = computed(() => characterById(props.personId)!);
const all = computed(() => relationsFor(props.personId));
const otherId = (r: { from: string; to: string }) =>
  r.from === props.personId ? r.to : r.from;
const relations = computed(() =>
  all.value.filter(
    (r) =>
      (!type.value || r.type === type.value) &&
      (!faction.value ||
        profileById(otherId(r))?.factionId === faction.value) &&
      normalize(
        [
          characterById(otherId(r))?.name,
          characterById(otherId(r))?.role,
          r.label,
          r.note,
        ].join(" "),
      ).includes(normalize(q.value.trim())),
  ),
);
function visit(id: string) {
  void router.push(characterRelationsPath(id));
}
function reset() {
  const {
    relationType: _t,
    relationFaction: _f,
    relationQ: _q,
    ...query
  } = route.query;
  void router.replace({ path: route.path, hash: route.hash, query });
}
</script>
<template>
  <section
    id="relationships"
    class="person-relations"
    aria-labelledby="person-relations-title"
  >
    <header>
      <p class="eyebrow">CONNECTIONS & CONFLICTS</p>
      <h2 id="person-relations-title">{{ person.name }}的人物关系</h2>
      <p>
        以本人为中心阅读亲属、友谊、合作、指挥、冲突与背叛。选择关联人物，可进入对方的人物档案与关系。
      </p>
    </header>
    <p class="people-draft-note">
      包含剧情剧透。合作不等于隶属，跨机构联系不构成统一命令链；同一人物之间可能有多条关系，性质与方向以下方逐条说明为准。
    </p>
    <template v-if="all.length">
      <div class="toolbar relations-toolbar">
        <select v-model="type" aria-label="筛选关系类型">
          <option value="">全部关系类型</option>
          <option
            v-for="(label, id) in relationshipTypes"
            :key="id"
            :value="id"
          >
            {{ label }}
          </option>
        </select>
        <select v-model="faction" aria-label="筛选关联人物派系">
          <option value="">全部关联群体</option>
          <option
            v-for="group in peopleData.factions"
            :key="group.id"
            :value="group.id"
          >
            {{ group.title }}
          </option>
        </select>
        <label class="search"
          ><input
            v-model="q"
            aria-label="搜索本人人物关系"
            placeholder="搜索关联人物、关系或剧情关键词…"
        /></label>
      </div>
      <p role="status" class="person-relations-count">
        {{ person.name }} · 显示 {{ relations.length }} /
        {{ all.length }} 条关系
      </p>
      <RelationsGraph
        v-if="relations.length"
        :person-id="personId"
        :relations="relations"
        @select="visit"
      />
      <div v-if="relations.length" class="relations-key">
        <span
          v-for="(label, id) in relationshipTypes"
          :key="id"
          :class="String(id)"
          ><i />{{ label }}</span
        >
      </div>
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
            <template
              v-for="(id, index) in [relation.from, relation.to]"
              :key="id"
              ><span v-if="index" class="relationship-arrow">{{
                relation.type === "command" ? "→" : "↔"
              }}</span
              ><RouterLink
                :to="characterRelationsPath(id)"
                :data-faction="profileById(id)!.factionId"
                ><CharacterPortrait :id="id" /><span
                  class="relationship-person-identity"
                  ><span class="relationship-person-name">{{
                    characterById(id)?.name
                  }}</span
                  ><small class="relationship-person-role">{{
                    characterById(id)?.role
                  }}</small></span
                ></RouterLink
              ></template
            >
          </div>
          <h3>{{ relation.label }}</h3>
          <p>{{ relation.note }}</p>
          <RouterLink
            :to="characterRelationsPath(otherId(relation))"
            class="person-read"
            >阅读{{ characterById(otherId(relation))?.name }}的人物档案与关系
            ↗</RouterLink
          >
        </article>
      </div>
      <div v-if="!relations.length" class="empty">
        没有符合当前筛选的关系。<button class="reset" @click="reset">
          清除关系筛选
        </button>
      </div>
    </template>
    <div v-else class="note person-relations-empty">
      现有V5.0关系表尚未为{{
        person.name
      }}建立固定连线。可继续阅读人物背景与关联任务；不会据历史原型或共同出场自动补造关系。
    </div>
  </section>
</template>
