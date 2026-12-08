<script setup lang="ts">
import { RouterLink, useRoute } from "vue-router";
import { party, partyArt } from "../data/parties";
import { characterById } from "../data/archive";
import { characterPath } from "../data/people";
import ConceptImage from "./ConceptImage.vue";
import EntityLinks from "./EntityLinks.vue";
const route = useRoute();
</script>

<template>
  <section
    id="companions"
    class="coalition-section coalition-political-field"
    aria-labelledby="coalition-political-field-title"
  >
    <div class="party-image-spread">
      <div>
        <p class="place-kicker">ALLIANCES & THE WIDER POLITICAL FIELD</p>
        <h2 id="coalition-political-field-title">
          联盟不是吞并，<br /><em>合作也不是隶属。</em>
        </h2>
        <p>
          UPF保留各社区的独立声音。民主党与共和党则作为真实时代背景另列，不据历史原型推定每名虚构角色的党籍。
        </p>
        <RouterLink
          :to="{
            path: route.path,
            query: route.query,
            hash: '#coalition-communities',
          }"
          class="place-text-link"
          >阅读联盟的社会基础 →</RouterLink
        >
      </div>
      <ConceptImage :art="partyArt('people-assembly')" />
    </div>
    <div class="party-companions">
      <article v-for="organization in party.companions" :key="organization.id">
        <p class="place-kicker">{{ organization.kind }}</p>
        <h3>
          {{ organization.name }}<small>{{ organization.english }}</small>
        </h3>
        <p>{{ organization.text }}</p>
        <p>{{ organization.extra }}</p>
        <small class="party-status">{{ organization.status }}</small>
        <div>
          <RouterLink
            v-for="id in organization.characterIds"
            :key="id"
            class="linked"
            :to="characterPath(id)"
            >{{ characterById(id)?.name }}</RouterLink
          >
          <EntityLinks :ids="organization.missionIds" kind="mission" />
        </div>
        <a
          v-for="source in party.sources.filter((s) =>
            organization.sourceIds?.includes(s.id),
          )"
          :key="source.id"
          :href="source.url"
          target="_blank"
          rel="noopener noreferrer"
          class="historical-source"
          >{{ source.title }} ↗</a
        >
      </article>
    </div>
  </section>
</template>
