<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { coalition, coalitionArt } from "../data/rainbow-coalition";
import { archive, assetUrl, characterById } from "../data/archive";
import { characterPath } from "../data/people";
import { useQueryField } from "../composables/useQueryField";
import { useConceptGallery } from "../composables/useConceptGallery";
import PlaceHero from "../components/PlaceHero.vue";
import ConceptImage from "../components/ConceptImage.vue";
import CharacterPortrait from "../components/CharacterPortrait.vue";
import EntityLinks from "../components/EntityLinks.vue";
import CoalitionPoliticalField from "../components/CoalitionPoliticalField.vue";

const route = useRoute();
const { open } = useConceptGallery();
const groupQuery = useQueryField("community", coalition.groups[0]!.id);
const endingQuery = useQueryField("ending", "R2");
const selectedGroup = computed(
  () =>
    coalition.groups.find((group) => group.id === groupQuery.value) ||
    coalition.groups[0]!,
);
const selectedEnding = computed(
  () =>
    coalition.routes.find((ending) => ending.routeId === endingQuery.value) ||
    coalition.routes.find((ending) => ending.routeId === "R2")!,
);
const finalRoute = computed(() =>
  archive.routes.find((ending) => ending.id === selectedEnding.value.routeId)!,
);
const sections = [
  ["coalition-overview", "联盟概览"],
  ["coalition-communities", "社会基础"],
  ["coalition-work", "共同诉求"],
  ["companions", "联盟与党派"],
  ["coalition-people", "人物与联络"],
  ["coalition-timeline", "联盟历程"],
  ["coalition-endings", "五条终章"],
  ["coalition-history", "历史原型"],
];
const categories = [
  {
    id: "core",
    label: "推动联盟的人",
    english: "ORGANIZERS & COMMUNITY REPRESENTATIVES",
  },
  {
    id: "partners",
    label: "保有独立立场的伙伴",
    english: "INDEPENDENT PARTNERS",
  },
  {
    id: "interlocutors",
    label: "协商的对象与边界",
    english: "NEGOTIATION & INSTITUTIONAL POWER",
  },
];
const peopleIn = (category: string) =>
  coalition.people.filter((person) => person.category === category);
const sourcesFor = (ids: string[]) =>
  coalition.sources.filter((source) => ids.includes(source.id));
const closingArt = coalitionArt("delegates");
</script>

<template>
  <div class="place-page coalition-page">
    <PlaceHero
      :art="coalitionArt('hall')"
      eyebrow="C3 / THE RAINBOW COALITION"
      title="彩虹联盟"
      english="Rainbow Coalition"
      :intro="`${coalition.identity.formalName} · ${coalition.identity.acronym} / 新迦太基的跨社区联合阵线`"
    >
      <RouterLink
        :to="{
          path: route.path,
          query: route.query,
          hash: '#coalition-communities',
        }"
        class="place-button"
        >走进不同的社区 ↓</RouterLink
      >
      <a
        :href="assetUrl('ALL_POWER_Rainbow_Coalition.md')"
        download
        class="place-button subtle"
        >下载联盟设定文档</a
      >
    </PlaceHero>
    <div class="place-inner">
      <nav
        class="party-navigation coalition-navigation"
        aria-label="彩虹联盟章节"
      >
        <RouterLink
          v-for="[id, title] in sections"
          :key="id"
          :to="{ path: route.path, query: route.query, hash: `#${id}` }"
          >{{ title }}</RouterLink
        >
      </nav>
      <p class="place-disclaimer">{{ coalition.boundary }}</p>
      <section
        id="coalition-overview"
        class="coalition-section coalition-overview"
      >
        <div>
          <p class="place-kicker">MANY COMMUNITIES. A COMMON CAUSE.</p>
          <h2>不同的街区，<br /><em>共同的生活。</em></h2>
          <p v-for="paragraph in coalition.introduction" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>
        <aside class="coalition-identity">
          <span class="coalition-monogram" aria-hidden="true">UPF</span>
          <h3>{{ coalition.identity.formalName }}</h3>
          <p>{{ coalition.identity.kind }}</p>
          <dl>
            <dt>英文名称</dt>
            <dd>{{ coalition.identity.english }}</dd>
            <dt>建立</dt>
            <dd>{{ coalition.identity.founded }}</dd>
            <dt>主要时期</dt>
            <dd>{{ coalition.identity.period }}</dd>
            <dt>活动地</dt>
            <dd>{{ coalition.identity.location }}</dd>
          </dl>
          <p class="coalition-motto">{{ coalition.identity.motto }}</p>
          <RouterLink
            :to="{ path: route.path, query: route.query, hash: '#companions' }"
            class="place-text-link"
            >联盟与黑豹党的关系 →</RouterLink
          >
        </aside>
      </section>
      <section id="coalition-communities" class="coalition-section">
        <header class="coalition-section-heading">
          <p class="place-kicker">THE SOCIAL FOUNDATIONS</p>
          <h2>谁坐在同一张桌前。</h2>
          <p>
            选择一个社区或协作网络，了解它带来的力量、坚持的诉求，以及合作中仍然存在的分歧。
          </p>
        </header>
        <div class="coalition-assembly">
          <div class="coalition-assembly-centre">
            <span>UPF</span><strong>联合人民阵线</strong
            ><small>共同协商 · 各自自主</small>
          </div>
          <div class="coalition-group-selector" aria-label="选择联盟社会基础">
            <button
              v-for="group in coalition.groups"
              :key="group.id"
              type="button"
              :style="{ '--bloc-color': group.color }"
              :aria-pressed="selectedGroup.id === group.id"
              aria-controls="coalition-group-detail"
              @click="groupQuery = group.id"
            >
              <span class="coalition-bloc-dot" aria-hidden="true"></span
              ><strong>{{ group.name }}</strong
              ><small>{{ group.kind }}</small
              ><span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
        <article
          id="coalition-group-detail"
          class="coalition-group-detail"
          :style="{ '--bloc-color': selectedGroup.color }"
          aria-live="polite"
          aria-atomic="true"
        >
          <header>
            <p class="place-kicker">{{ selectedGroup.english }}</p>
            <h3>{{ selectedGroup.name }}</h3>
            <p class="coalition-group-status">{{ selectedGroup.status }}</p>
          </header>
          <div class="coalition-group-priorities">
            <h4>这群人为何参与</h4>
            <ul>
              <li v-for="priority in selectedGroup.priorities" :key="priority">
                {{ priority }}
              </li>
            </ul>
          </div>
          <div>
            <h4>带入联盟的力量</h4>
            <p>{{ selectedGroup.contribution }}</p>
            <h4>仍需面对的分歧</h4>
            <p>{{ selectedGroup.tension }}</p>
          </div>
          <div
            v-if="selectedGroup.characterIds.length"
            class="coalition-group-representatives"
          >
            <span>相关人物</span
            ><RouterLink
              v-for="id in selectedGroup.characterIds"
              :key="id"
              :to="characterPath(id)"
              >{{ characterById(id)?.name
              }}<small>{{ characterById(id)?.role }}</small></RouterLink
            >
          </div>
        </article>
      </section>
      <section id="coalition-work" class="coalition-section">
        <div class="coalition-image-spread">
          <ConceptImage :art="coalitionArt('aid')" />
          <div>
            <p class="place-kicker">SOLIDARITY IN EVERYDAY LIFE</p>
            <h2>联盟，<br /><em>从互相承担开始。</em></h2>
            <p>
              一份食物、一条求助消息、一次共同守住的公共服务，让跨社区合作成为可以感受到的日常。
            </p>
          </div>
        </div>
        <div class="coalition-demands">
          <article
            v-for="(demand, index) in coalition.demands"
            :key="demand.id"
          >
            <span>{{ String(index + 1).padStart(2, "0") }}</span>
            <h3>{{ demand.title }}</h3>
            <p>{{ demand.text }}</p>
          </article>
        </div>
        <div class="coalition-principles">
          <p class="place-kicker">HOW THE COALITION HOLDS TOGETHER</p>
          <h3>共同合作的几条原则</h3>
          <div>
            <article
              v-for="principle in coalition.principles"
              :key="principle.id"
            >
              <h4>{{ principle.title }}</h4>
              <p>{{ principle.text }}</p>
            </article>
          </div>
        </div>
      </section>
      <CoalitionPoliticalField />
      <section id="coalition-people" class="coalition-section">
        <header class="coalition-section-heading">
          <p class="place-kicker">THE PEOPLE BETWEEN COMMUNITIES</p>
          <h2>联盟通过人，<br /><em>走进另一条街。</em></h2>
          <p>
            这里区分组织推动者、独立协作伙伴与制度协商对象。人物的党内或公共职位沿用现有档案，合作关系不自动赋予联盟职务。
          </p>
        </header>
        <section
          v-for="category in categories"
          :key="category.id"
          class="coalition-people-category"
          :data-category="category.id"
        >
          <header>
            <p class="place-kicker">{{ category.english }}</p>
            <h3>{{ category.label }}</h3>
          </header>
          <div class="coalition-people-grid">
            <article
              v-for="person in peopleIn(category.id)"
              :key="person.characterId"
              class="coalition-person"
            >
              <RouterLink
                :to="characterPath(person.characterId)"
                class="coalition-person-heading"
                ><CharacterPortrait :id="person.characterId" /><span
                  ><strong>{{ characterById(person.characterId)?.name }}</strong
                  ><small>{{
                    characterById(person.characterId)?.role
                  }}</small></span
                ><span aria-hidden="true">↗</span></RouterLink
              >
              <h4>{{ person.label }}</h4>
              <p>{{ person.text }}</p>
            </article>
          </div>
        </section>
      </section>
      <section id="coalition-timeline" class="coalition-section">
        <header class="coalition-section-heading">
          <p class="place-kicker">1969—1972 / THE COALITION IN TIME</p>
          <h2>建立合作，<br /><em>也承受分裂。</em></h2>
          <p>
            {{ coalition.timelineIntro }}
          </p>
        </header>
        <ol class="coalition-timeline" aria-label="彩虹联盟发展时间线">
          <li
            v-for="(stage, index) in coalition.timeline"
            :key="stage.id"
            :data-coalition-stage="stage.id"
          >
            <div class="coalition-time-stamp">
              <span>{{ String(index + 1).padStart(2, "0") }}</span><strong>{{
                stage.years
              }}</strong>
            </div>
            <article>
              <h3>{{ stage.title }}</h3>
              <p>{{ stage.text }}</p>
              <div class="coalition-timeline-people">
                <RouterLink
                  v-for="id in stage.characterIds"
                  :key="id"
                  :to="characterPath(id)"
                  >{{ characterById(id)?.name }}</RouterLink
                >
              </div>
              <EntityLinks :ids="stage.missionIds" kind="mission" />
            </article>
          </li>
        </ol>
      </section>
      <section id="coalition-endings" class="coalition-section">
        <header class="coalition-section-heading">
          <p class="place-kicker">FIVE ROUTES / ONE ORGANIZATIONAL END</p>
          <h2>共同走出的道路，<br /><em>会通向哪里。</em></h2>
          <p>
            选择一条终章路线，查看联盟在这一种政治高点中的作用与分裂方式。五条路线互斥，全部汇入
            M60。
          </p>
        </header>
        <div class="coalition-ending-controls" aria-label="选择联盟终章路线">
          <button
            v-for="ending in coalition.routes"
            :key="ending.routeId"
            type="button"
            :aria-pressed="selectedEnding.routeId === ending.routeId"
            aria-controls="coalition-ending-detail"
            @click="endingQuery = ending.routeId"
          >
            <span>{{ ending.routeId }}</span>{{ ending.title }}
          </button>
        </div>
        <article
          id="coalition-ending-detail"
          class="coalition-ending-detail"
          aria-live="polite"
          aria-atomic="true"
        >
          <p class="place-kicker">{{ finalRoute.titleEn }}</p>
          <h3>{{ selectedEnding.title }}</h3>
          <span class="coalition-peak">革命高点 · {{ finalRoute.peak }}</span>
          <p>{{ selectedEnding.text }}</p>
          <EntityLinks :ids="finalRoute.missionIds" kind="mission" /><RouterLink
            :to="`/routes/${selectedEnding.routeId.toLowerCase()}`"
            class="place-text-link"
            >阅读这条终章的完整剧情 →</RouterLink
          >
          <div class="coalition-ending-convergence">
            <span aria-hidden="true">↓</span
            ><strong>M60 · 统一黑豹党覆灭</strong
            ><small
              >Robert在E01离城；Simone在所有路线存活。社区项目与独立组织的遗产另行延续。</small
            >
          </div>
        </article>
      </section>
      <section id="coalition-history" class="coalition-section">
        <header class="coalition-section-heading">
          <p class="place-kicker">CHICAGO, 1969 / HISTORY & ADAPTATION</p>
          <h2>{{ coalition.history.title }}</h2>
          <p>{{ coalition.history.boundary }}</p>
        </header>
        <div class="coalition-history-copy">
          <p
            v-for="(paragraph, index) in coalition.history.paragraphs"
            :key="index"
          >
            {{ paragraph.text
            }}<span class="coalition-inline-sources"
              ><a
                v-for="source in sourcesFor(paragraph.sourceIds)"
                :key="source.id"
                :href="source.url"
                target="_blank"
                rel="noopener noreferrer"
                >{{ source.org }} ↗</a
              ></span
            >
          </p>
        </div>
        <div class="coalition-history-people">
          <article
            v-for="person in coalition.history.people"
            :key="person.name"
          >
            <p class="place-kicker">HISTORICAL PERSON</p>
            <h3>{{ person.name }}</h3>
            <small>{{ person.role }}</small>
            <p>{{ person.text }}</p>
            <RouterLink
              v-if="person.characterId"
              :to="characterPath(person.characterId)"
              >游戏历史参照：{{
                characterById(person.characterId)?.name
              }}
              →</RouterLink
            ><a
              v-for="source in sourcesFor(person.sourceIds)"
              :key="source.id"
              :href="source.url"
              target="_blank"
              rel="noopener noreferrer"
              >{{ source.title }} ↗</a
            >
          </article>
        </div>
        <details class="coalition-source-note">
          <summary>改编与资料说明</summary>
          <p v-for="note in coalition.sourceNotes" :key="note">{{ note }}</p>
          <ol>
            <li v-for="source in coalition.sources" :key="source.id">
              <a :href="source.url" target="_blank" rel="noopener noreferrer">{{
                source.title
              }}</a><small>{{ source.org }}</small>
            </li>
          </ol>
        </details>
      </section>
    </div>
    <section
      class="place-hero coalition-afterword"
      aria-labelledby="coalition-afterword-title"
    >
      <img
        class="place-hero-image"
        :src="assetUrl(closingArt.src)"
        :alt="closingArt.alt"
        loading="lazy"
        decoding="async"
        width="1672"
        height="941"
      />
      <div class="place-hero-shade" aria-hidden="true"></div>
      <div class="place-hero-copy">
        <p class="place-kicker">THE ORGANIZATION ENDS. PEOPLE REMAIN.</p>
        <h2 id="coalition-afterword-title">
          共同走过的路，<br /><em>留在不同的人手中。</em>
        </h2>
        <p class="place-hero-intro">
          联盟的历史也属于保住诊所的人、继续办学的人，以及重新组织邻里生活的人。
        </p>
        <RouterLink to="/chapters/epilogue" class="place-button"
          >走进革命之后 →</RouterLink
        >
      </div>
      <button
        class="hero-image-open"
        type="button"
        :aria-label="`放大概念图：${closingArt.title}`"
        @click="open(closingArt)"
      >
        查看概念图 ↗</button
      ><span class="place-hero-credit"
        >{{ closingArt.year }} · 原创生成概念图</span
      >
    </section>
    <div class="place-inner coalition-footer">
      <p class="place-disclaimer">
        本页配图均为虚构场景的原创生成概念图，匿名人物不对应固定角色，也不是历史现场照片。新增合作原则为设定补全，现有任务与人物定稿优先。
      </p>
      <RouterLink to="/parties" class="place-button subtle"
        >黑豹党介绍 →</RouterLink
      ><RouterLink to="/factions" class="place-text-link"
        >其他势力 →</RouterLink
      >
    </div>
  </div>
</template>
