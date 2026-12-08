<script setup lang="ts">
import { RouterLink, useRoute } from "vue-router";
import type { FactionEntry } from "../types/factions";
import {
  factionAtlas,
  factionArt,
  factionAnchor,
  factionPath,
  factionById,
} from "../data/factions";
import { characterById, finalRouteById } from "../data/archive";
import { characterPath } from "../data/people";
import FactionHistory from "./FactionHistory.vue";
import ConceptImage from "./ConceptImage.vue";
import CharacterPortrait from "./CharacterPortrait.vue";
import EntityLinks from "./EntityLinks.vue";
defineProps<{
  entry: FactionEntry;
  nested?: boolean;
  policeHeading?: boolean;
  pageHeading?: boolean;
}>();
const route = useRoute();
const categoryName = (id: string) =>
  factionAtlas.categories.find((c) => c.id === id)?.title;
</script>
<template>
  <article
    :id="`faction-${entry.id}`"
    :class="nested ? 'faction-subinstitution' : 'faction-dossier'"
    :data-institution="entry.id"
    :style="nested ? undefined : { '--institution-color': entry.color.hex }"
  >
    <header v-if="policeHeading" class="faction-group-heading">
      <p class="eyebrow">FEDERAL INVESTIGATION & CITY POLICING</p>
      <h2>FBI与市警</h2>
      <p>FBI与NCPD分别介绍，西区分局隶属NCPD。州警与县警在州政府条目内阅读。</p>
      <div>
        <RouterLink
          v-for="police in factionAtlas.entries.filter(
            (item) => item.category === 'law-enforcement',
          )"
          :key="police.id"
          :to="factionPath(police.id)"
          >{{ police.name }} ↗</RouterLink
        >
      </div>
    </header>
    <header class="faction-dossier-heading">
      <p class="eyebrow">
        {{ entry.english }} / {{ categoryName(entry.category) }}
      </p>
      <component :is="pageHeading ? 'h1' : 'h2'">{{ entry.name }}</component>
      <p class="faction-tagline">{{ entry.tagline }}</p>
      <RouterLink
        class="faction-history-shortcut"
        :to="{
          path: route.path,
          query: route.query,
          hash: '#history-' + entry.id,
        }"
        >阅读历史背景与游戏映射 ↓</RouterLink
      >
    </header>
    <p v-if="nested" class="faction-parent-label">州政府体系内的执法机构</p>
    <nav
      v-if="entry.institutions?.length"
      class="faction-institution-nav"
      aria-label="州政府下的执法机构"
    >
      <RouterLink
        v-for="institution in entry.institutions"
        :key="institution.id"
        :to="{
          path: route.path,
          query: route.query,
          hash: factionAnchor(institution.id),
        }"
        >{{ institution.name }} ↓</RouterLink
      >
    </nav>
    <div class="faction-overview">
      <ConceptImage :art="factionArt(entry)" />
      <div>
        <p class="faction-summary">{{ entry.summary }}</p>
        <p v-for="text in entry.overview" :key="text">{{ text }}</p>
      </div>
    </div>
    <section v-if="entry.politicalNetwork" class="faction-political-network">
      <div class="faction-section-label">
        <p class="eyebrow">THE FIRST POINT OF CONTACT</p>
        <h3>{{ entry.politicalNetwork.title }}</h3>
        <p>{{ entry.politicalNetwork.intro }}</p>
      </div>
      <div
        v-for="(art, index) in entry.politicalNetwork.artworks"
        :key="art.id"
        class="faction-network-spread"
        :class="{ reverse: index % 2 }"
      >
        <ConceptImage :art="art" />
        <div>
          <h4>{{ art.title }}</h4>
          <p>{{ entry.politicalNetwork.paragraphs[index] }}</p>
          <RouterLink :to="characterPath('C59')" class="place-text-link"
            >阅读Clarence的人物档案 ↗</RouterLink
          >
        </div>
      </div>
      <p>{{ entry.politicalNetwork.paragraphs[2] }}</p>
    </section>
    <div class="faction-section-label">
      <p class="eyebrow">STRUCTURE & DIFFERENCES</p>
      <h3>内部人物与职责</h3>
      <p>按剧情角色与联系介绍，不将所有人物视为同一派别。</p>
    </div>
    <div class="faction-structure">
      <section v-for="part in entry.structure" :key="part.title">
        <h4>{{ part.title }}</h4>
        <p>{{ part.text }}</p>
        <div class="faction-inline-people">
          <RouterLink
            v-for="id in part.characterIds"
            :key="id"
            :to="characterPath(id)"
            >{{ characterById(id)?.name }}</RouterLink
          >
        </div>
      </section>
    </div>
    <div class="faction-art-spread">
      <ConceptImage :art="factionArt(entry, 'interior')" />
      <div>
        <p class="eyebrow">INSIDE THE INSTITUTION</p>
        <h3>{{ entry.scene.title }}</h3>
        <p>{{ entry.scene.text }}</p>
      </div>
    </div>
    <div class="faction-powers">
      <section>
        <p class="eyebrow">INTERESTS</p>
        <h3>目标与诉求</h3>
        <ul>
          <li v-for="item in entry.goals" :key="item">{{ item }}</li>
        </ul>
      </section>
      <section>
        <p class="eyebrow">RESOURCES</p>
        <h3>掌握的资源</h3>
        <ul>
          <li v-for="item in entry.resources" :key="item">{{ item }}</li>
        </ul>
      </section>
      <section>
        <p class="eyebrow">BOUNDARIES</p>
        <h3>权力与设定边界</h3>
        <ul>
          <li v-for="item in entry.limits" :key="item">{{ item }}</li>
        </ul>
      </section>
    </div>
    <div class="faction-section-label">
      <p class="eyebrow">IN THE STORY</p>
      <h3>剧情中的变化</h3>
    </div>
    <ol class="faction-timeline">
      <li v-for="phase in entry.phases" :key="phase.title">
        <span>{{ phase.years }}</span>
        <div>
          <h4>{{ phase.title }}</h4>
          <p>{{ phase.text }}</p>
          <EntityLinks :ids="phase.missionIds" kind="mission" />
        </div>
      </li>
    </ol>
    <div v-if="entry.routeIds.length" class="faction-routes">
      <p class="eyebrow">FINAL ROUTE CONNECTIONS</p>
      <p>以下终章路线互斥，关联不表示全部发生。</p>
      <RouterLink
        v-for="id in entry.routeIds"
        :key="id"
        :to="`/routes/${id.toLowerCase()}`"
        class="chip"
        >{{ id }} · {{ finalRouteById(id)?.title }}</RouterLink
      >
    </div>
    <div class="faction-section-label">
      <p class="eyebrow">PEOPLE & ROLES</p>
      <h3>相关人物</h3>
      <p>人物按本条目的叙事联系列出，具体任职与独立身份以人物档案为准。</p>
    </div>
    <div class="faction-people">
      <RouterLink
        v-for="id in entry.characterIds"
        :key="id"
        :to="characterPath(id)"
        class="faction-person"
        ><CharacterPortrait :id="id" />
        <div>
          <strong>{{ characterById(id)?.name }}</strong><small>{{
            characterById(id)?.role
          }}</small
          ><span>人物档案与关系 ↗</span>
        </div></RouterLink
      >
    </div>
    <section class="faction-connections">
      <h3>与其他势力的联系</h3>
      <div>
        <RouterLink
          v-for="link in entry.connections"
          :key="link.targetId"
          :to="factionPath(link.targetId)"
          ><span>{{ factionById(link.targetId)?.name }} ↗</span
          ><strong>{{ link.label }}</strong>
          <p>{{ link.text }}</p></RouterLink
        >
      </div>
    </section>
    <FactionHistory :entry="entry" />
    <section
      v-if="entry.institutions?.length"
      class="state-institutions"
      aria-label="州政府附属警务机构"
    >
      <FactionDossier
        v-for="institution in entry.institutions"
        :key="institution.id"
        :entry="institution"
        nested
      />
    </section>
    <div class="faction-boundary">
      <strong>历史与虚构</strong>
      <p>{{ entry.boundary }}</p>
      <RouterLink to="/history">查看历史映射与真实人物资料 ↗</RouterLink>
    </div>
  </article>
</template>
