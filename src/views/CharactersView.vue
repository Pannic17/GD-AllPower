<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { archive, normalize, assetUrl } from "../data/archive";
import {
  peopleData,
  characterPath,
  profileById,
  directoryGroupFor,
} from "../data/people";
import { useQueryField } from "../composables/useQueryField";
import SimoneSpotlight from "../components/SimoneSpotlight.vue";
import SimoneGallery from "../components/SimoneGallery.vue";
import SectionHeading from "../components/SectionHeading.vue";
import PeopleNav from "../components/PeopleNav.vue";
import CharacterPortrait from "../components/CharacterPortrait.vue";
const route = useRoute(),
  router = useRouter();
function reset() {
  void router.replace({ path: "/characters" });
}
const q = useQueryField("q"),
  factionQuery = useQueryField("faction"),
  focus = useQueryField("focus");
const faction = computed({
  get: () => directoryGroupFor(factionQuery.value)?.id || factionQuery.value,
  set: (value: string) => {
    factionQuery.value = value;
  },
});
const people = computed(() =>
  archive.characters.filter((c) => {
    const p = profileById(c.id)!;
    return (
      (!faction.value ||
        directoryGroupFor(p.factionId)?.id === faction.value ||
        c.faction === faction.value) &&
      (focus.value !== "featured" || p.featured) &&
      normalize(
        [c.name, c.role, c.prototype, c.description, p.tagline, ...p.tags].join(
          " ",
        ),
      ).includes(normalize(q.value.trim()))
    );
  }),
);
const hasProtagonist = computed(() => people.value.some((c) => c.id === "C05"));
const groups = computed(() =>
  peopleData.directoryGroups
    .map((f) => ({
      ...f,
      people: people.value.filter(
        (c) =>
          c.id !== "C05" && f.factionIds.includes(profileById(c.id)!.factionId),
      ),
    }))
    .filter((f) => f.people.length),
);
</script>
<template>
  <SimoneSpotlight v-if="hasProtagonist" />
  <SimoneGallery v-if="hasProtagonist" />
  <SectionHeading
    v-if="!hasProtagonist"
    eyebrow="D / THE PEOPLE"
    title="革命中的人们"
    english="Character Dossiers"
    number="D"
    :intro="`${archive.characters.length}个独立人物档案。按组织与社会群体阅读他们的职务、背景、动机和剧情走向。`"
  />
  <header v-if="hasProtagonist" class="people-directory-heading">
    <p class="eyebrow">THE PEOPLE AROUND HER</p>
    <h2>与她共同走过这座城市的人们</h2>
    <p>
      {{
        archive.characters.length - 1
      }}名其他人物，按组织、家庭与社会关系分组阅读。
    </p>
  </header>
  <PeopleNav /><a
    class="linked"
    :href="assetUrl('ALL_POWER_People_Atlas.md')"
    download
    >下载人物与历史参照档案 ↓</a
  >
  <div class="people-intro">
    <strong>人先于符号。</strong>
    <p>
      四位领导人的分歧、街头伙伴的信任、研究者的独立与权力人物的选择，都发生在同一座城市里。
    </p>
    <small
      >全部角色与肖像为虚构或综合改编；背景扩写、外观概念与真实历史原型分别标注。</small
    >
  </div>
  <div class="toolbar people-toolbar">
    <label class="search"
      ><input
        v-model="q"
        aria-label="搜索人物"
        placeholder="搜索姓名、职务、原型或人物主题…"
    /></label>
    <select v-model="faction" aria-label="筛选人物派系">
      <option value="">全部派系与群体</option>
      <option
        v-for="group in peopleData.directoryGroups"
        :key="group.id"
        :value="group.id"
      >
        {{ group.title }}
      </option>
    </select>
    <select v-model="focus" aria-label="筛选人物重要程度">
      <option value="">全部人物</option>
      <option value="featured">重点人物</option>
    </select>
  </div>
  <p role="status">
    显示 {{ people.length }} / {{ archive.characters.length }} 名人物 ·
    {{ groups.length }} 类群体<span v-if="hasProtagonist">
      · 含独立展示的主角</span
    >
  </p>
  <nav class="faction-jump" aria-label="人物分组索引">
    <RouterLink
      v-if="hasProtagonist"
      :to="{ path: route.path, query: route.query, hash: '#protagonist' }"
      >主角 Simone Carter <small>1</small></RouterLink
    >
    <RouterLink
      v-for="group in groups"
      :key="group.id"
      :to="{
        path: route.path,
        query: route.query,
        hash: `#faction-${group.id}`,
      }"
      >{{ group.title }} <small>{{ group.people.length }}</small></RouterLink
    >
  </nav>
  <section
    v-for="group in groups"
    :id="`faction-${group.id}`"
    :key="group.id"
    class="faction-section"
    :data-faction="group.id"
  >
    <header>
      <p class="eyebrow">{{ group.english }}</p>
      <h2>
        {{ group.title }}<span>{{ group.people.length }}</span>
      </h2>
      <p>{{ group.description }}</p>
    </header>
    <div class="people-grid">
      <article
        v-for="person in group.people"
        :key="person.id"
        class="person-card"
      >
        <RouterLink
          :to="characterPath(person.id)"
          class="person-image-link"
          :aria-label="`阅读${person.name}的人物档案`"
          ><CharacterPortrait :id="person.id" /><span
            v-if="profileById(person.id)!.featured"
            class="person-featured"
            >重点人物</span
          ></RouterLink
        >
        <div class="person-card-copy">
          <p class="eyebrow">{{ person.id }} / 虚构人物</p>
          <h3>
            <RouterLink :to="characterPath(person.id)">{{
              person.name
            }}</RouterLink>
          </h3>
          <p class="person-role">{{ person.role }}</p>
          <p>{{ profileById(person.id)!.tagline }}</p>
          <div class="person-tags">
            <span v-for="tag in profileById(person.id)!.tags" :key="tag">{{
              tag
            }}</span>
          </div>
          <RouterLink :to="characterPath(person.id)" class="person-read"
            >阅读人物档案 ↗</RouterLink
          >
        </div>
      </article>
    </div>
  </section>
  <div v-if="!people.length" class="empty">
    没有符合条件的人物。<button class="reset" @click="reset">清除筛选</button>
  </div>
</template>
