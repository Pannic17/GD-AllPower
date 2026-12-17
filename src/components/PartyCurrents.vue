<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import { RouterLink } from "vue-router";
import { party } from "../data/parties";
import { characterById } from "../data/archive";
import { characterPath } from "../data/people";
import { useQueryField } from "../composables/useQueryField";
import { useScrollScenes } from "../composables/useScrollScenes";
import CharacterPortrait from "./CharacterPortrait.vue";
import EntityLinks from "./EntityLinks.vue";

const root = ref<HTMLElement>();
const controls = ref<HTMLElement>();
const line = useQueryField("line", "C01");
const current = computed(
  () =>
    party.currents.find((c) => c.characterId === line.value) ||
    party.currents[0]!,
);
const leaderInitials: Record<string, string> = {
  C01: "TM",
  C02: "RS",
  C03: "FH",
  C04: "EC",
  C10: "EB",
};
const { available, enabled, toggle } = useScrollScenes(root);

async function navigate(event: KeyboardEvent, index: number) {
  let target = index;
  if (event.key === "ArrowRight" || event.key === "ArrowDown")
    target = (index + 1) % party.currents.length;
  else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
    target = (index + party.currents.length - 1) % party.currents.length;
  else if (event.key === "Home") target = 0;
  else if (event.key === "End") target = party.currents.length - 1;
  else return;
  event.preventDefault();
  line.value = party.currents[target]!.characterId;
  await nextTick();
  controls.value
    ?.querySelectorAll<HTMLButtonElement>("button")
    [target]?.focus();
}
</script>

<template>
  <section
    id="currents"
    ref="root"
    class="party-section party-currents"
    :class="{ 'is-motion-active': enabled }"
  >
    <header class="party-section-heading party-currents-heading">
      <div>
        <p class="place-kicker">FIVE CURRENTS, ONE PARTY</p>
        <h2>五种力量，<br />同一个党。</h2>
        <p>
          五位领导人先后提出各自的政治主张。切换人物，查看他们依赖的支持、彼此的分歧与各自承担的后果。
        </p>
      </div>
      <button
        v-if="available"
        class="party-motion-toggle"
        type="button"
        :aria-pressed="enabled"
        @click="toggle"
      >
        {{ enabled ? "暂停动效" : "开启动效" }}
        <span aria-hidden="true">{{ enabled ? "Ⅱ" : "▷" }}</span>
      </button>
    </header>
    <div
      ref="controls"
      class="party-current-controls"
      role="group"
      aria-label="选择党内路线"
    >
      <button
        v-for="(item, index) in party.currents"
        :key="item.characterId"
        type="button"
        data-scroll-scene
        :class="{ 'scene-reverse': index % 2 === 1 }"
        :aria-pressed="current.characterId === item.characterId"
        aria-controls="party-current-panel"
        @click="line = item.characterId"
        @keydown="navigate($event, index)"
      >
        <div class="party-current-image">
          <CharacterPortrait :id="item.characterId" />
          <span class="party-current-initials" aria-hidden="true">{{
            leaderInitials[item.characterId]
          }}</span>
          <span class="party-current-read" aria-hidden="true"
            >{{
              current.characterId === item.characterId ? "正在阅读" : "阅读主张"
            }}
            ↗</span
          >
        </div>
        <span class="party-current-label"
          >{{ characterById(item.characterId)?.name
          }}<small>{{ item.title }}</small
          ><span class="party-current-card-headline">{{
            item.presentation.kicker
          }}</span></span
        >
      </button>
    </div>
    <div
      id="party-current-panel"
      class="party-current-stage"
      aria-live="polite"
      aria-atomic="true"
    >
      <Transition
        name="party-current"
        mode="out-in"
        :duration="enabled ? { enter: 820, leave: 220 } : 0"
      >
        <article :key="current.characterId" class="party-current-detail">
          <div class="party-current-feature-portrait">
            <CharacterPortrait :id="current.characterId" />
            <span aria-hidden="true">{{
              leaderInitials[current.characterId]
            }}</span>
          </div>
          <div class="party-current-argument">
            <header>
              <p class="place-kicker">{{ current.presentation.kicker }}</p>
              <p class="party-current-name">
                {{ characterById(current.characterId)?.name }}
                <span>{{ characterById(current.characterId)?.role }}</span>
              </p>
              <h3>{{ current.presentation.headline }}</h3>
              <p class="party-current-description">{{ current.text }}</p>
            </header>
            <ol class="party-current-theses">
              <li
                v-for="(thesis, index) in current.presentation.theses"
                :key="thesis.title"
                :style="{ '--thesis-index': index }"
              >
                <span aria-hidden="true">0{{ index + 1 }}</span>
                <div>
                  <h4>{{ thesis.title }}</h4>
                  <p>{{ thesis.text }}</p>
                </div>
              </li>
            </ol>
            <aside class="party-current-tension">
              <span>路线的张力</span>
              <p>{{ current.presentation.tension }}</p>
            </aside>
            <footer class="party-current-links">
              <RouterLink
                :to="characterPath(current.characterId)"
                class="place-text-link"
                >阅读人物档案 ↗</RouterLink
              >
              <EntityLinks :ids="current.missionIds" kind="mission" />
            </footer>
          </div>
        </article>
      </Transition>
    </div>
    <p class="party-currents-footnote">
      主张为游戏人物的路线归纳，随剧情发展而改变；不是历史人物原话，也不是四份独立纲领。
    </p>
  </section>
</template>
