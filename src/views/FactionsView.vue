<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import {
  factionAtlas,
  factionArt,
  filterFactions,
  factionAnchor,
} from "../data/factions";
import { assetUrl, characterById, finalRouteById } from "../data/archive";
import { characterPath } from "../data/people";
import { useQueryField } from "../composables/useQueryField";
import SectionHeading from "../components/SectionHeading.vue";
import FactionHistory from "../components/FactionHistory.vue";
import ConceptImage from "../components/ConceptImage.vue";
import CharacterPortrait from "../components/CharacterPortrait.vue";
import EntityLinks from "../components/EntityLinks.vue";
const route = useRoute(),
  router = useRouter();
const q = useQueryField("q"),
  kind = useQueryField("kind");
const visible = computed(() => filterFactions(q.value, kind.value));
const firstPoliceId = computed(
  () => visible.value.find((entry) => entry.category === "law-enforcement")?.id,
);
const categoryName = (id: string) =>
  factionAtlas.categories.find((c) => c.id === id)?.title;
function reset() {
  void router.replace({ path: "/factions" });
}
</script>
<template>
  <SectionHeading
    eyebrow="F / THE OTHER POWERS"
    title="城市中的其他力量"
    english="Power Beyond the Party"
    number="F"
    intro="从家族餐桌到联邦档案，从大学课堂到社区诊所。不同势力，在同一座城市中争取不同的未来。"
  />
  <div class="factions-intro">
    <p>{{ factionAtlas.note }}</p>
    <div class="factions-intro-actions">
      <a class="chip" :href="assetUrl('ALL_POWER_Factions_Atlas.md')" download
        >下载完整势力介绍 ↓</a
      ><RouterLink class="chip" to="/parties"
        >黑豹解放党与政治联盟 ↗</RouterLink
      >
    </div>
  </div>
  <div class="toolbar factions-toolbar">
    <label class="search"
      ><input
        v-model="q"
        aria-label="搜索势力"
        placeholder="搜索势力、人物、任务或权力主题…" /></label
    ><select v-model="kind" aria-label="筛选势力类型">
      <option value="">全部类型</option>
      <option
        v-for="category in factionAtlas.categories"
        :key="category.id"
        :value="category.id"
      >
        {{ category.title }}
      </option>
    </select>
  </div>
  <p role="status" class="factions-status">
    显示 {{ visible.length }} / {{ factionAtlas.entries.length }} 类势力 ·
    同页完整阅读
  </p>
  <nav aria-label="势力章节导航" class="factions-jump">
    <RouterLink
      v-for="entry in visible"
      :key="entry.id"
      :style="{ '--institution-color': entry.color.hex }"
      :to="{
        path: route.path,
        query: route.query,
        hash: factionAnchor(entry.id),
      }"
      ><span class="faction-color-dot" aria-hidden="true"></span
      >{{ entry.name }}</RouterLink
    >
  </nav>
  <p class="people-draft-note">{{ factionAtlas.visualNote }}</p>
  <article
    v-for="entry in visible"
    :id="`faction-${entry.id}`"
    :key="entry.id"
    class="faction-dossier"
    :data-institution="entry.id"
    :style="{ '--institution-color': entry.color.hex }"
  >
    <header v-if="entry.id === firstPoliceId" class="faction-group-heading">
      <p class="eyebrow">FOUR DISTINCT INSTITUTIONS</p>
      <h2>FBI与警察</h2>
      <p>
        FBI、NCPD、县警与州警分别介绍。西区分局隶属NCPD；各机构的合作、指挥与责任按具体人物和行动阅读。
      </p>
      <div>
        <RouterLink
          v-for="police in factionAtlas.entries.filter(
            (item) => item.category === 'law-enforcement',
          )"
          :key="police.id"
          :to="{ path: '/factions', hash: factionAnchor(police.id) }"
          >{{ police.name }} ↗</RouterLink
        >
      </div>
    </header>
    <header class="faction-dossier-heading">
      <p class="eyebrow">
        {{ entry.english }} / {{ categoryName(entry.category) }}
      </p>
      <h2>{{ entry.name }}</h2>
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
          :to="{ path: '/factions', hash: factionAnchor(link.targetId) }"
          ><span
            >{{
              factionAtlas.entries.find((f) => f.id === link.targetId)?.name
            }}
            ↗</span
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
  <div v-if="!visible.length" class="empty">
    没有符合条件的势力。<button class="reset" @click="reset">
      清除筛选，查看全部
    </button>
  </div>
  <div v-if="visible.length" class="factions-end">
    <RouterLink :to="{ path: route.path, query: route.query, hash: '#content' }"
      >返回页首 ↑</RouterLink
    ><RouterLink to="/characters">按人物继续阅读 →</RouterLink>
  </div>
</template>
