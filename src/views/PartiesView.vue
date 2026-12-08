<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { party, partyArt } from "../data/parties";
import { assetUrl, archive, characterById } from "../data/archive";
import { characterPath } from "../data/people";
import { useQueryField } from "../composables/useQueryField";
import LeadershipSection from "../components/LeadershipSection.vue";
import PlaceHero from "../components/PlaceHero.vue";
import ConceptImage from "../components/ConceptImage.vue";
import CharacterPortrait from "../components/CharacterPortrait.vue";
import EntityLinks from "../components/EntityLinks.vue";
const route = useRoute();
const line = useQueryField("line", "C01");
const current = computed(
  () =>
    party.currents.find((c) => c.characterId === line.value) ||
    party.currents[0]!,
);
const sections = [
  ["identity", "组织概览"],
  ["platform", "政治主张"],
  ["offices", "组织与职务"],
  ["governance", "成员与制度"],
  ["programs", "生存计划"],
  ["currents", "内部路线"],
  ["phases", "组织历程"],
  ["leadership", "领导权更迭"],
  ["companions", "联盟与党派"],
  ["historical-party", "历史与虚构"],
];
</script>
<template>
  <div class="place-page party-page">
    <PlaceHero
      :art="partyArt('founding-hall')"
      eyebrow="C1 / POLITICAL ORGANIZATIONS"
      :title="party.identity.name"
      :english="party.identity.english"
      intro="从街头的保护关系，到共同生活的政治制度。"
      ><RouterLink
        :to="{ path: route.path, query: route.query, hash: '#platform' }"
        class="place-button"
        >阅读政治主张 ↓</RouterLink
      ><a
        :href="assetUrl('ALL_POWER_Party_Atlas.md')"
        download
        class="place-button subtle"
        >下载党派设定文档</a
      ></PlaceHero
    >
    <div class="place-inner">
      <nav class="party-navigation" aria-label="党派介绍章节">
        <RouterLink
          v-for="[id, title] in sections"
          :key="id"
          :to="{ path: route.path, query: route.query, hash: `#${id}` }"
          >{{ title }}</RouterLink
        >
      </nav>
      <p class="place-disclaimer">{{ party.boundary }}</p>
      <section id="identity" class="party-identity party-section">
        <div>
          <p class="place-kicker">THE PANTHER LIBERATION PARTY</p>
          <h2>从一间活动室，<br /><em>到一座共同体。</em></h2>
          <p v-for="text in party.introduction" :key="text">{{ text }}</p>
        </div>
        <aside class="party-facts">
          <p class="place-kicker">PLP / GAME ORGANIZATION</p>
          <h3>{{ party.identity.name }}</h3>
          <dl>
            <dt>常用简称</dt>
            <dd>
              {{ party.identity.shortName }} / {{ party.identity.acronym }}
            </dd>
            <dt>组织性质</dt>
            <dd>{{ party.identity.kind }}</dd>
            <dt>成立</dt>
            <dd>{{ party.identity.founded }}</dd>
            <dt>主要活动地</dt>
            <dd>{{ party.identity.location }}</dd>
            <dt>统一组织时期</dt>
            <dd>{{ party.identity.period }}</dd>
          </dl>
          <p class="party-motto">{{ party.identity.motto }}</p>
          <small>{{ party.identity.namingNote }}</small>
        </aside>
      </section>
      <section id="platform" class="party-section">
        <header class="party-section-heading">
          <p class="place-kicker">A PROGRAM FOR COMMON LIFE</p>
          <h2>政治主张与十项议题</h2>
          <p>{{ party.platform.note }}</p>
        </header>
        <div class="party-platform">
          <article
            v-for="(point, index) in party.platform.points"
            :key="point.id"
          >
            <span class="party-point-number">{{
              String(index + 1).padStart(2, "0")
            }}</span>
            <h3>{{ point.title }}</h3>
            <p>{{ point.text }}</p>
            <EntityLinks :ids="point.missionIds" kind="mission" />
          </article>
        </div>
      </section>
      <section id="offices" class="party-section">
        <header class="party-section-heading">
          <p class="place-kicker">THE ORGANIZATION</p>
          <h2>职务不同，权力也不同。</h2>
          <p>
            以下沿用V5.0人物职务，不是严格的同期人员编制图。独立盟友不自动进入中央委员会，秘密线人关系也不属于党的正式命令链。
          </p>
        </header>
        <div class="table-wrap party-offices">
          <table>
            <thead>
              <tr>
                <th>人物与游戏职务</th>
                <th>职责侧重</th>
                <th>权力边界与剧情含义</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="office in party.offices" :key="office.characterId">
                <td>
                  <RouterLink
                    class="party-person"
                    :to="characterPath(office.characterId)"
                    ><CharacterPortrait :id="office.characterId" /><span
                      >{{ characterById(office.characterId)?.name
                      }}<small>{{
                        characterById(office.characterId)?.role
                      }}</small></span
                    ></RouterLink
                  >
                </td>
                <td>{{ office.responsibility }}</td>
                <td>{{ office.boundary }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section id="governance" class="party-section">
        <header class="party-section-heading">
          <p class="place-kicker">MEMBERSHIP & ACCOUNTABILITY</p>
          <h2>一个组织，怎样对人负责。</h2>
          <p>{{ party.governance.note }}</p>
        </header>
        <div class="party-governance">
          <details
            v-for="(rule, index) in party.governance.rules"
            :key="rule.title"
            :open="index === 0"
          >
            <summary>{{ rule.title }}</summary>
            <p>{{ rule.text }}</p>
          </details>
        </div>
      </section>
      <section id="programs" class="party-section">
        <div class="party-image-spread">
          <ConceptImage :art="partyArt('survival-programs')" />
          <div>
            <p class="place-kicker">SURVIVAL BEFORE REVOLUTION</p>
            <h2>先让人们生活。</h2>
            <p>
              服务能否持续，决定居民是否仍愿意把希望交给组织。政治合法性既在演讲中形成，也在第二天有没有早餐、诊所是否独立、住所是否安全中受到检验。
            </p>
          </div>
        </div>
        <div class="party-programs">
          <article v-for="program in party.programs" :key="program.id">
            <h3>{{ program.title }}</h3>
            <p>{{ program.text }}</p>
            <div class="party-program-people">
              <RouterLink
                v-for="id in program.characterIds"
                :key="id"
                :to="characterPath(id)"
                >{{ characterById(id)?.name }}</RouterLink
              >
            </div>
            <EntityLinks :ids="program.missionIds" kind="mission" />
          </article>
        </div>
      </section>
      <section id="currents" class="party-section">
        <header class="party-section-heading">
          <p class="place-kicker">FOUR CURRENTS, ONE PARTY</p>
          <h2>四种力量，同一个党。</h2>
          <p>
            这些是党内人物的路线与权力重心，不是四个独立政党，也不能把每位普通成员固定为某位领袖的私人追随者。
          </p>
        </header>
        <div class="party-current-controls" aria-label="选择党内路线">
          <button
            v-for="item in party.currents"
            :key="item.characterId"
            :aria-pressed="current.characterId === item.characterId"
            @click="line = item.characterId"
          >
            <CharacterPortrait :id="item.characterId" /><span
              >{{ characterById(item.characterId)?.name
              }}<small>{{ item.title }}</small></span
            >
          </button>
        </div>
        <article class="party-current-detail" aria-live="polite">
          <p class="place-kicker">
            {{ characterById(current.characterId)?.name }}
          </p>
          <h3>{{ current.title }}</h3>
          <p>{{ current.text }}</p>
          <RouterLink
            :to="characterPath(current.characterId)"
            class="place-text-link"
            >阅读人物档案 ↗</RouterLink
          >
          <div><EntityLinks :ids="current.missionIds" kind="mission" /></div>
        </article>
      </section>
      <section id="phases" class="party-section">
        <header class="party-section-heading">
          <p class="place-kicker">1966—1972 / THE PARTY IN TIME</p>
          <h2>统一不是始终存在的状态。</h2>
        </header>
        <ol class="party-timeline">
          <li v-for="phase in party.phases" :key="phase.id">
            <span>{{ phase.years }}</span>
            <div>
              <h3>{{ phase.title }}</h3>
              <p>{{ phase.text }}</p>
              <div v-if="phase.leaderIds.length" class="party-leader">
                阶段领导：<RouterLink
                  v-for="id in phase.leaderIds"
                  :key="id"
                  :to="characterPath(id)"
                  >{{ characterById(id)?.name }}</RouterLink
                >
              </div>
              <EntityLinks :ids="phase.missionIds" kind="mission" />
            </div>
          </li>
        </ol>
        <div class="party-final-routes">
          <p class="place-kicker">M59 → 五条互斥路线之一 → M60</p>
          <h3>革命高点不同，统一组织的覆灭固定。</h3>
          <RouterLink
            v-for="ending in archive.routes"
            :key="ending.id"
            :to="`/routes/${ending.id.toLowerCase()}`"
            ><span>{{ ending.id }} / {{ ending.title }}</span
            ><small>{{ ending.peak }}</small></RouterLink
          ><RouterLink to="/chapters/act-7" class="place-text-link"
            >打开第七幕分支图 →</RouterLink
          >
        </div>
      </section>
      <LeadershipSection />
      <section id="companions" class="party-section">
        <div class="party-image-spread">
          <div>
            <p class="place-kicker">ALLIANCES & THE WIDER POLITICAL FIELD</p>
            <h2>联盟不是吞并，<br /><em>合作也不是隶属。</em></h2>
            <p>
              UPF保留各社区的独立声音。民主党与共和党则作为真实时代背景另列，不据历史原型推定每名虚构角色的党籍。
            </p>
          </div>
          <ConceptImage :art="partyArt('people-assembly')" />
        </div>
        <div class="party-companions">
          <article
            v-for="organization in party.companions"
            :key="organization.id"
          >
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
                >{{ characterById(id)?.name }}</RouterLink><EntityLinks
                :ids="organization.missionIds"
                kind="mission"
              />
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
      <section id="historical-party" class="party-section">
        <header class="party-section-heading">
          <p class="place-kicker">HISTORY IS A REFERENCE, NOT A SCRIPT</p>
          <h2>{{ party.history.title }}</h2>
          <p>{{ party.history.text }}</p>
        </header>
        <div class="table-wrap">
          <table class="party-history-table">
            <thead>
              <tr>
                <th>比较项</th>
                <th>真实历史与资料语境</th>
                <th>游戏中的改编</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in party.history.differences" :key="row[0]">
                <th>{{ row[0] }}</th>
                <td>{{ row[1] }}</td>
                <td>{{ row[2] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="party-sources">
          <a
            v-for="source in party.sources"
            :key="source.id"
            :href="source.url"
            target="_blank"
            rel="noopener noreferrer"
            >{{ source.title }} ↗</a
          ><RouterLink to="/history"
            >打开完整历史映射与真实人物资料 →</RouterLink
          >
        </div>
      </section>
      <section class="party-section party-afterword">
        <ConceptImage :art="partyArt('after-the-party')" />
        <p class="place-kicker">AFTER THE PARTY</p>
        <h2>党可以结束，<br /><em>共同生活仍要继续。</em></h2>
        <p>
          Robert离开，Simone存活。合作社、独立诊所与被保留下来的记忆属于不同的人，不再由一个统一组织替他们决定未来。
        </p>
        <RouterLink to="/chapters/epilogue" class="place-button"
          >进入尾声 →</RouterLink
        >
      </section>
      <p class="place-disclaimer">
        四幅组织场景均为原创生成概念图；画中匿名人物不对应固定角色，也不是历史现场的照片。新增制度细节为创作草案，V5.0固定人物与任务优先。
      </p>
      <RouterLink to="/factions" class="place-button"
        >继续阅读：其他势力 →</RouterLink
      >
    </div>
  </div>
</template>
