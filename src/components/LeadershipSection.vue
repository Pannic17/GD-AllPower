<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { archive, assetUrl, characterById } from "../data/archive";
import { characterPath } from "../data/people";
import { partyOwnership } from "../data/parties";
import { partyEraScreens, type PartyEraScreen } from "../data/party-timeline";
import { useEraTimeline } from "../composables/useEraTimeline";
import { useConceptGallery } from "../composables/useConceptGallery";
import CharacterPortrait from "./CharacterPortrait.vue";
import EntityLinks from "./EntityLinks.vue";

const { open } = useConceptGallery();
const root = ref<HTMLElement>();
const after = ref<HTMLElement>();
const { activeIndex, available, enabled, toggle, goTo } = useEraTimeline(root);
const titleOf = (screen: PartyEraScreen) =>
  screen.kind === "era" ? screen.entry.phase.title : screen.event.title;
const tagOf = (screen: PartyEraScreen) =>
  screen.kind === "era" ? screen.entry.tag : "轰炸";
const artOf = (screen: PartyEraScreen) =>
  screen.kind === "era" ? screen.entry.art : screen.art;
const numberOf = (screen: PartyEraScreen) =>
  screen.kind === "event"
    ? "✦"
    : String(
        partyEraScreens
          .filter((item) => item.kind === "era")
          .findIndex((item) => item.id === screen.id) + 1,
      ).padStart(2, "0");
function next(index: number) {
  if (index < partyEraScreens.length - 1) goTo(index + 1);
  else
    after.value?.scrollIntoView({
      block: "start",
      behavior: enabled.value ? "smooth" : "instant",
    });
}
</script>

<template>
  <section
    id="leadership"
    ref="root"
    class="party-section party-history"
    :class="{ 'is-era-motion': enabled }"
  >
    <span id="phases" class="party-history-anchor" aria-hidden="true"></span>
    <header class="party-section-heading party-history-heading" data-era-entry>
      <div>
        <p class="place-kicker">THE PARTY IN TIME / WHO HOLDS POWER</p>
        <h2>组织历程与领导权更迭</h2>
        <p>
          从共同创党，到统一组织的终结。沿着贯通的年代轴，读清每一次权力转向的原因。向下滚动，逐屏走进六个时代与Blackwood轰炸。
        </p>
      </div>
      <span class="party-history-period"
        >1966—1972<br /><small>以及此后</small></span
      >
    </header>
    <div class="party-era-timeline">
      <div class="party-era-toolbar" aria-label="时代阅读控制">
        <nav class="party-era-nav" aria-label="选择时代或关键事件">
          <button
            v-for="(screen, index) in partyEraScreens"
            :key="screen.id"
            type="button"
            :aria-label="`跳转到${titleOf(screen)}`"
            :aria-current="activeIndex === index ? 'step' : undefined"
            @click="goTo(index)"
          >
            <span>{{ numberOf(screen) }}</span>
            <span>{{ tagOf(screen) }}</span>
          </button>
        </nav>
        <div class="party-era-controls">
          <button
            type="button"
            aria-label="上一时代"
            :disabled="activeIndex === 0"
            @click="goTo(activeIndex - 1)"
          >
            ↑
          </button>
          <button
            type="button"
            aria-label="下一时代"
            :disabled="activeIndex === partyEraScreens.length - 1"
            @click="goTo(activeIndex + 1)"
          >
            ↓
          </button>
          <button
            class="party-era-motion"
            type="button"
            aria-label="切换时间轴动效"
            :aria-pressed="enabled"
            :disabled="!available"
            @click="toggle"
          >
            <span aria-hidden="true">{{ enabled ? "Ⅱ" : "▷" }}</span>{{
              enabled ? "暂停动效" : "开启动效"
            }}
          </button>
        </div>
      </div>
      <ol
        class="party-timeline party-history-timeline"
        aria-label="组织历程与领导权时间轴"
      >
        <li
          v-for="(screen, index) in partyEraScreens"
          :id="`era-${screen.id}`"
          :key="screen.id"
          class="party-era-screen"
          :class="{
            'is-current': activeIndex === index,
            'is-turning-point': screen.kind === 'event',
          }"
          :data-era-screen="screen.id"
          :data-phase-id="screen.kind === 'era' ? screen.id : undefined"
          :data-event-id="screen.kind === 'event' ? screen.id : undefined"
        >
          <article class="party-history-card">
            <figure class="party-history-art">
              <button
                type="button"
                :aria-label="`放大概念图：${artOf(screen).title}`"
                @click="open(artOf(screen))"
              >
                <img
                  :src="assetUrl(artOf(screen).src)"
                  :alt="artOf(screen).alt"
                  loading="lazy"
                  decoding="async"
                  width="1672"
                  height="941"
                />
                <span aria-hidden="true">↗</span>
              </button>
              <figcaption>{{ artOf(screen).year }} · 原创概念图</figcaption>
            </figure>
            <div v-if="screen.kind === 'era'" class="party-era-copy">
              <div class="party-history-time">
                <span class="party-history-step"
                  >{{ numberOf(screen) }} / {{ screen.entry.tag }}</span
                >
                <span class="party-history-date">{{
                  screen.entry.leadership.years
                }}</span>
                <small
                  v-if="
                    screen.entry.phase.years !== screen.entry.leadership.years
                  "
                  class="party-history-events"
                  >事件跨度<br />{{ screen.entry.phase.years }}</small
                >
              </div>
              <header class="party-history-card-heading">
                <RouterLink
                  v-for="id in screen.entry.phase.leaderIds"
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
                  v-if="!screen.entry.phase.leaderIds.length"
                  class="party-history-leader party-history-ended"
                >
                  {{ screen.entry.leadership.leader
                  }}<small>没有继任的统一中央</small>
                </p>
                <h3>{{ screen.entry.phase.title }}</h3>
              </header>
              <div class="party-history-story">
                <p>{{ screen.entry.phase.text }}</p>
                <section
                  class="party-history-handoff"
                  aria-label="这一阶段的权力变化"
                >
                  <div class="party-handoff-pair">
                    <span>{{ screen.entry.handoff.from }}</span
                    ><span aria-hidden="true">→</span
                    ><strong>{{ screen.entry.handoff.to }}</strong>
                  </div>
                  <h4>{{ screen.entry.handoff.title }}</h4>
                  <p><span>缘由</span>{{ screen.entry.handoff.cause }}</p>
                  <p><span>变化</span>{{ screen.entry.handoff.change }}</p>
                  <div class="party-handoff-missions">
                    <EntityLinks
                      :ids="screen.entry.handoff.missionIds"
                      kind="mission"
                    />
                  </div>
                </section>
                <details class="party-history-record">
                  <summary>
                    <span
                      >{{
                        screen.entry.phase.leaderIds.length
                          ? "任期记录"
                          : "尾声记录"
                      }}
                      · {{ screen.entry.leadership.missions }}</span
                    ><span aria-hidden="true">＋</span>
                  </summary>
                  <p>{{ screen.entry.leadership.note }}</p>
                </details>
                <div class="party-history-missions">
                  <EntityLinks
                    :ids="screen.entry.phase.missionIds"
                    kind="mission"
                  />
                </div>
              </div>
            </div>
            <div v-else class="party-era-copy party-era-disaster">
              <div class="party-history-time">
                <span class="party-history-step"
                  >{{ screen.event.tag }} / {{ screen.event.missionId }}</span
                >
                <span class="party-history-date">{{ screen.event.years }}</span>
              </div>
              <header class="party-history-card-heading">
                <p class="party-era-event-label">THE BLACKWOOD TURNING POINT</p>
                <p class="party-era-continuity">Robert第一次接管期间 · M31</p>
                <h3>{{ screen.event.title }}</h3>
                <p class="party-era-subtitle">{{ screen.event.subtitle }}</p>
              </header>
              <div class="party-history-story">
                <p
                  v-for="paragraph in screen.event.paragraphs"
                  :key="paragraph"
                >
                  {{ paragraph }}
                </p>
              </div>
              <div
                class="party-era-impacts"
                aria-label="轰炸如何改变党内的力量关系"
              >
                <div v-for="impact in screen.event.impacts" :key="impact.title">
                  <h4>{{ impact.title }}</h4>
                  <p>{{ impact.text }}</p>
                </div>
              </div>
              <div class="party-history-missions">
                <EntityLinks :ids="screen.event.missionIds" kind="mission" />
              </div>
              <p class="party-era-fiction">
                虚构事件 · 借鉴历史中的种族暴力与国家镇压，非真实黑豹党史实。
              </p>
            </div>
            <button class="party-era-next" type="button" @click="next(index)">
              <span>{{
                index === partyEraScreens.length - 1
                  ? "继续阅读 · 终章路线与人物"
                  : `继续 · ${titleOf(partyEraScreens[index + 1]!)}`
              }}</span><span aria-hidden="true">↓</span>
            </button>
          </article>
        </li>
      </ol>
    </div>
    <div ref="after" class="party-history-after" data-era-exit>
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
    </div>
  </section>
</template>
