<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { characterById, normalize } from "../data/archive";
import { characterPath, profileById } from "../data/people";
import {
  simonePersonalConnections,
  simonePersonalRelationLabels,
} from "../data/simone-personal";
import { useQueryField } from "../composables/useQueryField";
import CharacterPortrait from "./CharacterPortrait.vue";

const route = useRoute();
const router = useRouter();
const type = useQueryField("relationType");
const faction = useQueryField("relationFaction");
const query = useQueryField("relationQ");
const connections = computed(() =>
  simonePersonalConnections.filter(
    (entry) =>
      (!type.value || entry.type === type.value) &&
      (!faction.value ||
        profileById(entry.characterId)?.factionId === faction.value) &&
      normalize(
        [
          characterById(entry.characterId)?.name,
          characterById(entry.characterId)?.role,
          entry.label,
          entry.headline,
          entry.text,
        ].join(" "),
      ).includes(normalize(query.value.trim())),
  ),
);

function reset() {
  const {
    relationType: _type,
    relationFaction: _faction,
    relationQ: _query,
    ...remaining
  } = route.query;
  void router.replace({ path: route.path, hash: route.hash, query: remaining });
}
</script>

<template>
  <section
    id="relationships"
    class="simone-connections"
    aria-labelledby="simone-connections-title"
  >
    <header class="simone-connections-heading">
      <p class="eyebrow">PERSONAL BONDS & REVOLUTIONARY COMPANIONS</p>
      <h2 id="simone-connections-title">她记住的是人。</h2>
      <p class="simone-connections-intro">
        私人纽带与革命同行：家人、旧友，以及共同建设、争论与承担的人。他们的联系贯穿她的生活与革命。
      </p>
    </header>
    <div class="simone-personal-controls">
      <label>
        <span>关系类型</span>
        <select v-model="type" aria-label="筛选关系类型">
          <option value="">全部关系</option>
          <option
            v-for="(label, value) in simonePersonalRelationLabels"
            :key="value"
            :value="value"
          >
            {{ label }}
          </option>
        </select>
      </label>
      <label>
        <span>寻找一个人</span>
        <input
          v-model="query"
          type="search"
          aria-label="搜索Simone的人物关系"
          placeholder="名字、共同经历…"
        />
      </label>
    </div>
    <p class="simone-personal-count" role="status">
      {{ connections.length }} /
      {{ simonePersonalConnections.length }} 位与她共同走过的人
    </p>
    <div v-if="connections.length" class="simone-personal-grid">
      <article
        v-for="entry in connections"
        :key="entry.characterId"
        class="simone-personal-card"
        :data-person-id="entry.characterId"
      >
        <RouterLink
          :to="characterPath(entry.characterId)"
          class="simone-personal-portrait"
          :aria-label="`阅读${characterById(entry.characterId)?.name}的人物档案`"
        >
          <CharacterPortrait :id="entry.characterId" />
        </RouterLink>
        <div class="simone-personal-copy">
          <p class="simone-personal-label">{{ entry.label }}</p>
          <h3>{{ characterById(entry.characterId)?.name }}</h3>
          <p class="simone-person-role">
            {{ characterById(entry.characterId)?.role }}
          </p>
          <h4>{{ entry.headline }}</h4>
          <p>{{ entry.text }}</p>
          <RouterLink
            :to="characterPath(entry.characterId)"
            class="simone-personal-link"
          >
            走进这个人的故事 ↗
          </RouterLink>
        </div>
      </article>
    </div>
    <div v-else class="simone-personal-empty">
      <p>当前筛选中没有找到这个人。</p>
      <button type="button" class="reset" @click="reset">清除关系筛选</button>
    </div>
  </section>
</template>
