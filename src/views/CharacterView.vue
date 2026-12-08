<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import {
  archive,
  characterById,
  missionById,
  typeNames,
  assetUrl,
} from "../data/archive";
import {
  profileBySlug,
  profileById,
  directoryGroupFor,
  peopleData,
  relationsFor,
  characterRelationsPath,
  historicalById,
} from "../data/people";
import CharacterRelations from "../components/CharacterRelations.vue";
import ProtagonistBiography from "../components/ProtagonistBiography.vue";
import SimoneSpotlight from "../components/SimoneSpotlight.vue";
import SimoneGallery from "../components/SimoneGallery.vue";
import CharacterPortrait from "../components/CharacterPortrait.vue";
import PeopleNav from "../components/PeopleNav.vue";
import HistoricalPersonCard from "../components/HistoricalPersonCard.vue";
import EntityLinks from "../components/EntityLinks.vue";
const props = defineProps<{ protagonist?: boolean }>();
const route = useRoute();
const profile = computed(() =>
  props.protagonist
    ? profileById("C05")!
    : profileBySlug(String(route.params.slug))!,
);
const person = computed(() => characterById(profile.value.id)!);
const faction = computed(() => directoryGroupFor(profile.value.factionId)!);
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
</script>
<template>
  <div class="character-page" :data-faction="profile.factionId">
    <PeopleNav />
    <RouterLink
      class="person-back"
      :to="{ path: '/characters', query: { faction: faction.id } }"
      >← {{ props.protagonist ? "角色档案" : faction.title }}</RouterLink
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
        <RouterLink class="chip" :to="characterRelationsPath(person.id)"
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
        <section id="background" class="person-background">
          <p class="eyebrow">FICTIONAL BACKGROUND</p>
          <h2>人物背景</h2>
          <p class="people-draft-note">
            新增背景扩写草案。既有V5.0固定事实与任务文本优先，外观不表示历史人物的真实容貌。
          </p>
          <p v-for="(paragraph, index) in profile.background" :key="index">
            {{ paragraph }}
          </p>
          <ProtagonistBiography v-if="props.protagonist" />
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
          <h2 id="timeline" class="section-head">剧情轨迹</h2>
          <p>
            沿用现有任务归属，可能包含回忆或后续影响，不代表每项任务中本人均直接出场。分支和尾声是候选内容，不能串成一条全部发生的经历。
          </p>
          <details
            v-for="{ title, missions } in timelineGroups"
            :key="title"
            :open="title === '主线任务' && !props.protagonist"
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
        <h2>{{ props.protagonist ? "主角档案导航" : "档案导航" }}</h2>
        <nav class="person-page-navigation" aria-label="人物页章节">
          <RouterLink :to="{ path: route.path, hash: '#relationships' }"
            >人物关系 {{ relations.length }}</RouterLink
          ><RouterLink :to="{ path: route.path, hash: '#background' }"
            >人物背景</RouterLink
          ><RouterLink :to="{ path: route.path, hash: '#timeline' }"
            >剧情轨迹</RouterLink
          ><template v-if="props.protagonist">
            <RouterLink to="/protagonist#simone-identity"
              >身份与设定</RouterLink
            >
            <RouterLink to="/protagonist#simone-background"
              >背景故事</RouterLink
            >
            <RouterLink to="/protagonist#simone-arc">人物成长</RouterLink>
            <RouterLink to="/protagonist#simone-open-questions"
              >尚未确定</RouterLink
            >
          </template>
        </nav>
        <a
          v-if="props.protagonist"
          class="linked"
          :href="assetUrl('ALL_POWER_Protagonist_Atlas.md')"
          download
          >下载完整主角介绍 ↓</a
        >
        <a
          v-if="props.protagonist"
          class="linked"
          :href="assetUrl('ALL_POWER_Simone_Character_Design.md')"
          download
          >下载主角视觉设计规范 ↓</a
        >
        <h3>关联任务编号</h3>
        <EntityLinks :ids="person.missionIds" kind="mission" />
      </aside>
    </div>
    <p class="people-draft-note">{{ peopleData.note }}</p>
    <CharacterRelations :key="person.id" :person-id="person.id" />
  </div>
</template>
