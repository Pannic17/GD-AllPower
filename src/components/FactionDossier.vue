<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
import type { FactionEntry } from "../types/factions";
import {
  factionAtlas,
  factionArt,
  factionPath,
  factionById,
} from "../data/factions";
import { characterById, finalRouteById } from "../data/archive";
import { characterPath } from "../data/people";
import FactionHistory from "./FactionHistory.vue";
import ConceptImage from "./ConceptImage.vue";
import FactionPeople from "./FactionPeople.vue";
import EntityLinks from "./EntityLinks.vue";
import { useScrollScenes } from "../composables/useScrollScenes";
defineProps<{
  entry: FactionEntry;
  policeHeading?: boolean;
  pageHeading?: boolean;
}>();
const root = ref<HTMLElement>();
const { enabled: motionEnabled } = useScrollScenes(root);
const categoryName = (id: string) =>
  factionAtlas.categories.find((c) => c.id === id)?.title;
</script>
<template>
  <article
    ref="root"
    :id="`faction-${entry.id}`"
    class="faction-dossier"
    :class="{ 'motion-enabled': motionEnabled }"
    :data-institution="entry.id"
    :style="{ '--institution-color': entry.color.hex }"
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
    </header>
    <FactionPeople :entry="entry" />
    <div class="faction-section-label">
      <p class="eyebrow">STRUCTURE & DIFFERENCES</p>
      <h3>内部职责</h3>
      <p>按剧情角色与联系介绍，不将所有人物视为同一派别。</p>
    </div>
    <div class="faction-structure">
      <section v-for="part in entry.structure" :key="part.title">
        <span
          v-for="anchor in part.anchorIds || []"
          :id="anchor"
          :key="anchor"
          class="faction-section-anchor"
          aria-hidden="true"
        ></span>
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
    <div class="faction-visual-heading">
      <div>
        <p class="eyebrow">FIELD NOTES / NEW CARTHAGE</p>
        <h3>势力与城市</h3>
      </div>
    </div>
    <div class="faction-overview faction-postcard" data-scroll-scene>
      <div class="faction-postcard-media">
        <ConceptImage :art="factionArt(entry)" />
      </div>
      <div class="faction-postcard-copy">
        <p class="eyebrow">POSITION & EVERYDAY LIFE</p>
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
        class="faction-network-spread faction-postcard"
        :class="{ reverse: index % 2, 'scene-reverse': index % 2 }"
        data-scroll-scene
      >
        <div class="faction-postcard-media">
          <ConceptImage :art="art" />
        </div>
        <div class="faction-postcard-copy">
          <h4>{{ art.title }}</h4>
          <p>{{ entry.politicalNetwork.paragraphs[index] }}</p>
          <RouterLink :to="characterPath('C59')" class="place-text-link"
            >阅读Clarence的人物档案 ↗</RouterLink
          >
        </div>
      </div>
      <p>{{ entry.politicalNetwork.paragraphs[2] }}</p>
    </section>
    <div
      class="faction-art-spread faction-postcard scene-reverse"
      data-scroll-scene
    >
      <div class="faction-postcard-media">
        <ConceptImage :art="factionArt(entry, 'interior')" />
      </div>
      <div class="faction-postcard-copy">
        <p class="eyebrow">INSIDE THE INSTITUTION</p>
        <h3>{{ entry.scene.title }}</h3>
        <p>{{ entry.scene.text }}</p>
      </div>
    </div>
    <div class="faction-powers">
      <section class="faction-note" data-scroll-scene>
        <p class="eyebrow">INTERESTS</p>
        <h3>目标与诉求</h3>
        <ul>
          <li v-for="item in entry.goals" :key="item">{{ item }}</li>
        </ul>
      </section>
      <section class="faction-note" data-scroll-scene>
        <p class="eyebrow">RESOURCES</p>
        <h3>掌握的资源</h3>
        <ul>
          <li v-for="item in entry.resources" :key="item">{{ item }}</li>
        </ul>
      </section>
      <section class="faction-note" data-scroll-scene>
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
      <li
        v-for="phase in entry.phases"
        :key="phase.title"
        class="faction-note"
        data-scroll-scene
      >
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
    <section class="faction-connections">
      <h3>与其他势力的联系</h3>
      <div>
        <RouterLink
          v-for="link in entry.connections"
          :key="link.targetId"
          class="faction-note"
          data-scroll-scene
          :to="factionPath(link.targetId)"
          ><span>{{ factionById(link.targetId)?.name }} ↗</span
          ><strong>{{ link.label }}</strong>
          <p>{{ link.text }}</p></RouterLink
        >
      </div>
    </section>
    <FactionHistory :entry="entry" />
    <div class="faction-boundary">
      <strong>历史与虚构</strong>
      <p>{{ entry.boundary }}</p>
      <RouterLink to="/history">查看历史映射与真实人物资料 ↗</RouterLink>
    </div>
  </article>
</template>
