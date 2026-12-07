<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import {
  archive,
  characterById,
  missionById,
  typeNames,
} from "../data/archive";
import {
  profileBySlug,
  profileById,
  peopleData,
  relationsFor,
  characterPath,
  historicalById,
} from "../data/people";
import SimoneSpotlight from "../components/SimoneSpotlight.vue";
import SimoneGallery from "../components/SimoneGallery.vue";
import CharacterPortrait from "../components/CharacterPortrait.vue";
import PeopleNav from "../components/PeopleNav.vue";
import HistoricalPersonCard from "../components/HistoricalPersonCard.vue";
import EntityLinks from "../components/EntityLinks.vue";
const route = useRoute();
const profile = computed(() => profileBySlug(String(route.params.slug))!);
const person = computed(() => characterById(profile.value.id)!);
const faction = computed(() =>
  peopleData.factions.find((f) => f.id === profile.value.factionId)!,
);
const relations = computed(() => relationsFor(person.value.id));
const history = computed(() =>
  profile.value.historicalIds.map((id) => historicalById(id)!),
);
const lines = computed(() =>
  archive.storylines.filter((l) => l.characterIds.includes(person.value.id)),
);
const tasks = computed(() =>
  person.value.missionIds.map((id) => missionById(id)!).filter(Boolean),
);
const main = computed(() => tasks.value.filter((m) => m.type === "main"));
const branches = computed(() => tasks.value.filter((m) => m.type === "branch"));
const epilogues = computed(() =>
  tasks.value.filter((m) => m.type === "epilogue"),
);
const timelineGroups = computed(() => [
  { title: "主线任务", missions: main.value },
  { title: "互斥终章分支", missions: branches.value },
  { title: "尾声候选", missions: epilogues.value },
]);
const otherId = (r: { from: string; to: string }) =>
  r.from === person.value.id ? r.to : r.from;
</script>
<template>
  <div class="character-page" :data-faction="profile.factionId">
    <PeopleNav />
    <RouterLink
      class="person-back"
      :to="{ path: '/characters', query: { faction: profile.factionId } }"
      >← {{ faction.title }}</RouterLink
    >
    <SimoneSpotlight v-if="person.id === 'C05'" detail />
    <header v-else class="person-hero">
      <CharacterPortrait :id="person.id" priority caption />
      <div>
        <p class="eyebrow">
          {{ person.id }} / {{ profile.featured ? "重点人物" : "人物档案" }} /
          虚构人物
        </p>
        <h1>{{ person.name }}</h1>
        <p class="person-tagline">{{ profile.tagline }}</p>
        <p class="person-role">{{ person.role }}</p>
        <div class="person-tags">
          <span v-for="tag in profile.tags" :key="tag">{{ tag }}</span>
        </div>
        <p>{{ person.description }}</p>
        <RouterLink
          class="chip"
          :to="{ path: '/relationships', query: { person: person.id } }"
          >查看人物关系 ↗</RouterLink
        ><RouterLink
          class="chip"
          :to="{ path: '/missions', query: { person: person.id } }"
          >关联任务 {{ tasks.length }} ↗</RouterLink
        >
      </div>
    </header>
    <SimoneGallery v-if="person.id === 'C05'" expanded />
    <div class="person-dossier-layout">
      <div>
        <section class="person-background">
          <p class="eyebrow">FICTIONAL BACKGROUND</p>
          <h2>人物背景</h2>
          <p class="people-draft-note">
            新增背景扩写草案。既有V5.0固定事实与任务文本优先，外观不表示历史人物的真实容貌。
          </p>
          <p v-for="(paragraph, index) in profile.background" :key="index">
            {{ paragraph }}
          </p>
        </section>
        <div class="person-motives">
          <article>
            <h3>核心动机</h3>
            <p>{{ profile.motivation }}</p>
          </article>
          <article>
            <h3>人物矛盾</h3>
            <p>{{ profile.conflict }}</p>
          </article>
        </div>
        <section v-if="lines.length">
          <h2 class="section-head">沿故事线继续阅读</h2>
          <RouterLink
            v-for="line in lines"
            :key="line.id"
            class="linked"
            :to="`/storylines/${line.slug}`"
            >{{ line.title }} →</RouterLink
          >
        </section>
        <section>
          <h2 class="section-head">剧情轨迹</h2>
          <p>
            沿用现有任务归属，可能包含回忆或后续影响，不代表每项任务中本人均直接出场。分支和尾声是候选内容，不能串成一条全部发生的经历。
          </p>
          <details
            v-for="{ title, missions } in timelineGroups"
            :key="title"
            :open="title === '主线任务'"
            class="person-timeline"
          >
            <summary>{{ title }} · {{ missions.length }}</summary>
            <ol>
              <li v-for="mission in missions" :key="mission.id">
                <RouterLink
                  :to="{ path: '/missions', query: { mission: mission.id } }"
                  ><span>{{ mission.id }}</span
                  >{{ mission.title }}</RouterLink
                ><small
                  >{{ mission.years }} / {{ typeNames[mission.type] }}</small
                >
                <p>{{ mission.summary }}</p>
              </li>
            </ol>
            <p v-if="!missions.length">该分类尚无固定任务归属。</p>
          </details>
        </section>
        <section v-if="history.length" class="person-history">
          <h2 class="section-head">真实历史人物参照</h2>
          <p>
            角色是综合改编或原创扩写；以下简介、实际经历和资料链接属于真实人物，不是对游戏阴谋与结局的证明。
          </p>
          <HistoricalPersonCard
            v-for="real in history"
            :key="real.id"
            :person="real"
          />
        </section>
        <div v-else class="note">
          此人物没有指定单一真实人物原型。{{
            person.prototype
          }}。不据此为其补造历史履历。
        </div>
      </div>
      <aside class="person-sidebar">
        <h2>人物关系</h2>
        <article
          v-for="relation in relations"
          :key="relation.id"
          class="person-related"
        >
          <RouterLink :to="characterPath(otherId(relation))"
            ><CharacterPortrait :id="otherId(relation)" /><span
              >{{ characterById(otherId(relation))?.name
              }}<small>{{ relation.label }}</small></span
            ></RouterLink
          >
          <p>{{ relation.note }}</p>
        </article>
        <p v-if="!relations.length">现有V5.0关系表尚未为该人物建立固定连线。</p>
        <RouterLink
          :to="{ path: '/relationships', query: { person: person.id } }"
          class="person-read"
          >在关系页继续阅读 →</RouterLink
        >
        <h3>关联任务编号</h3>
        <EntityLinks :ids="person.missionIds" kind="mission" />
      </aside>
    </div>
    <p class="people-draft-note">{{ peopleData.note }}</p>
  </div>
</template>
