<script setup lang="ts">
import { RouterLink } from "vue-router";
import { archive, assetUrl, characterById } from "../data/archive";
import { characterPath } from "../data/people";
import { partyOwnership } from "../data/parties";
import { partyTimeline } from "../data/party-timeline";
import { useConceptGallery } from "../composables/useConceptGallery";
import CharacterPortrait from "./CharacterPortrait.vue";
import EntityLinks from "./EntityLinks.vue";

const { open } = useConceptGallery();
</script>

<template>
  <section id="leadership" class="party-section party-history">
    <span id="phases" class="party-history-anchor" aria-hidden="true"></span>
    <header class="party-section-heading party-history-heading">
      <div>
        <p class="place-kicker">THE PARTY IN TIME / WHO HOLDS POWER</p>
        <h2>组织历程与领导权更迭</h2>
        <p>
          从共同创党，到统一组织的终结。沿着五段领导任期，读完组织的六段历程。
        </p>
      </div>
      <span class="party-history-period"
        >1966—1972<br /><small>以及此后</small></span
      >
    </header>
    <ol
      class="party-timeline party-history-timeline"
      aria-label="组织历程与领导权时间轴"
    >
      <li
        v-for="(entry, index) in partyTimeline"
        :key="entry.phaseId"
        :data-phase-id="entry.phaseId"
      >
        <div class="party-history-time">
          <span class="party-history-step"
            >{{ String(index + 1).padStart(2, "0") }} / {{ entry.tag }}</span
          >
          <span class="party-history-date">{{ entry.leadership.years }}</span>
          <small
            v-if="entry.phase.years !== entry.leadership.years"
            class="party-history-events"
            >事件跨度<br />{{ entry.phase.years }}</small
          >
        </div>
        <article class="party-history-card">
          <figure class="party-history-art">
            <button
              type="button"
              :aria-label="`放大概念图：${entry.art.title}`"
              @click="open(entry.art)"
            >
              <img
                :src="assetUrl(entry.art.src)"
                :alt="entry.art.alt"
                loading="lazy"
                decoding="async"
                width="1672"
                height="941"
              />
              <span aria-hidden="true">↗</span>
            </button>
            <figcaption>{{ entry.art.year }} · 原创概念图</figcaption>
          </figure>
          <header class="party-history-card-heading">
            <RouterLink
              v-for="id in entry.phase.leaderIds"
              :key="id"
              :to="characterPath(id)"
              class="party-history-leader"
            >
              <CharacterPortrait :id="id" />
              <span
                >{{ characterById(id)?.name
                }}<small>{{ characterById(id)?.role }}</small></span
              >
              <span class="party-history-profile-arrow" aria-hidden="true"
                >↗</span
              >
            </RouterLink>
            <p
              v-if="!entry.phase.leaderIds.length"
              class="party-history-leader party-history-ended"
            >
              {{ entry.leadership.leader }}<small>没有继任的统一中央</small>
            </p>
            <h3>{{ entry.phase.title }}</h3>
          </header>
          <div class="party-history-story">
            <p>{{ entry.phase.text }}</p>
            <details class="party-history-record">
              <summary>
                <span
                  >{{
                    entry.phase.leaderIds.length ? "任期记录" : "尾声记录"
                  }}
                  · {{ entry.leadership.missions }}</span
                ><span aria-hidden="true">＋</span>
              </summary>
              <p>{{ entry.leadership.note }}</p>
            </details>
            <div class="party-history-missions">
              <EntityLinks :ids="entry.phase.missionIds" kind="mission" />
            </div>
          </div>
        </article>
      </li>
    </ol>
    <p class="party-history-boundary">
      时间轴以领导任期为主，跨任期的事件另标时间范围。以上为党内领导权变化；州政府、医疗机构、地方资本与FBI各有独立权力体系。
    </p>
    <div class="party-history-extras">
      <div class="party-final-routes party-history-routes">
        <p class="place-kicker">M59 → 五条互斥路线之一 → M60</p>
        <h3>五种高点，同一个组织终点。</h3>
        <div class="party-history-route-list">
          <RouterLink
            v-for="ending in archive.routes"
            :key="ending.id"
            :to="`/routes/${ending.id.toLowerCase()}`"
            ><span>{{ ending.id }}</span
            ><strong>{{ ending.title }}</strong
            ><small>{{ ending.peak }}</small
            ><span aria-hidden="true">↗</span></RouterLink
          >
        </div>
        <RouterLink to="/chapters/act-7" class="place-text-link"
          >打开第七幕分支图 →</RouterLink
        >
      </div>
      <details class="party-history-ownership">
        <summary>
          <span
            ><small>PARTY MEMBERS & ALLIES</small
            ><strong>核心人物的任务归属</strong
            ><span>{{ partyOwnership.length }} 位党派相关人物</span></span
          ><span class="party-history-expand" aria-hidden="true">＋</span>
        </summary>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>人物</th>
                <th>职位／身份</th>
                <th>任务范围</th>
                <th>人物高潮</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in partyOwnership" :key="row.character.id">
                <td>
                  <RouterLink
                    :to="characterPath(row.character.id)"
                    class="party-ownership-person"
                    >{{ row.character.name }}</RouterLink
                  >
                </td>
                <td>{{ row.character.role }}</td>
                <td>{{ row.missions }}</td>
                <td>{{ row.climax }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </div>
  </section>
</template>
