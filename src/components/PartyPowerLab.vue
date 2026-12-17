<script setup lang="ts">
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import { characterById } from "../data/archive";
import { characterPath } from "../data/people";
import {
  getPowerSnapshot,
  powerAxes,
  powerLevelLabels,
  powerStages,
  type PowerActorId,
  type PowerPhase,
} from "../data/party-power";
import CharacterPortrait from "./CharacterPortrait.vue";
import EntityLinks from "./EntityLinks.vue";

const stageId = ref<string>("golden");
const phase = ref<PowerPhase>("after");
const selectedId = ref<PowerActorId>("C02");
const snapshot = computed(() => getPowerSnapshot(stageId.value, phase.value));
const selected = computed(() =>
  snapshot.value.actors.find(
    (actor) => actor.characterId === selectedId.value,
  )!,
);
const linkPath = (index: number) =>
  `M${((index + 0.5) * 1000) / snapshot.value.actors.length} 0 V18 H500 V55`;
</script>

<template>
  <section id="party-power" class="party-lab-module power-lab">
    <header class="power-lab-heading">
      <p class="place-kicker">POWER HAS MORE THAN ONE SOURCE</p>
      <h3>同一个党，谁在掌握什么。</h3>
      <p>
        切换政治截面，再点击人物。把正式职务、实际资源与群众信任放在一起看，才能理解领导权为什么会变化。
      </p>
    </header>
    <div
      class="power-stage-controls"
      role="group"
      aria-label="选择党内权力阶段"
    >
      <button
        v-for="stage in powerStages"
        :key="stage.id"
        type="button"
        :aria-pressed="stageId === stage.id"
        aria-controls="power-stage-detail"
        @click="stageId = stage.id"
      >
        {{ stage.label }}
      </button>
    </div>
    <div
      v-if="stageId === 'blackwood'"
      class="power-disaster-controls"
      role="group"
      aria-label="Blackwood灾难前后对照"
    >
      <span>M31 / 比较政治后果</span>
      <button
        type="button"
        :aria-pressed="phase === 'before'"
        @click="phase = 'before'"
      >
        灾难之前
      </button>
      <button
        type="button"
        :aria-pressed="phase === 'after'"
        @click="phase = 'after'"
      >
        灾难之后
      </button>
    </div>
    <div id="power-stage-detail" class="power-stage-detail">
      <header class="power-stage-intro" aria-live="polite" aria-atomic="true">
        <p class="place-kicker">{{ snapshot.missionLabel }}</p>
        <h4>{{ snapshot.title }}</h4>
        <p class="power-stage-leader">{{ snapshot.leader }}</p>
        <p>{{ snapshot.explanation }}</p>
      </header>
      <div
        class="power-actor-controls"
        role="group"
        aria-label="选择人物查看权力来源"
      >
        <button
          v-for="actor in snapshot.actors"
          :key="actor.characterId"
          type="button"
          :data-character="actor.characterId"
          :data-presence="actor.presence"
          :aria-pressed="selectedId === actor.characterId"
          aria-controls="power-actor-detail"
          @click="selectedId = actor.characterId"
        >
          <CharacterPortrait :id="actor.characterId" />
          <span class="power-actor-name">{{
            characterById(actor.characterId)?.name
          }}</span>
          <span class="power-actor-role">{{
            characterById(actor.characterId)?.role
          }}</span>
          <span class="power-actor-status">{{ actor.status }}</span>
          <span class="power-actor-source">{{ actor.source }}</span>
        </button>
      </div>
      <svg
        class="power-connectors"
        viewBox="0 0 1000 55"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          v-for="(actor, index) in snapshot.actors"
          :key="actor.characterId"
          :d="linkPath(index)"
          :class="{ 'is-limited': actor.presence !== 'active' }"
        />
      </svg>
      <div
        class="power-event-hub"
        :class="{ 'is-disaster': stageId === 'blackwood' && phase === 'after' }"
      >
        <strong>{{ snapshot.hub }}</strong><span>{{ snapshot.hubNote }}</span>
      </div>
      <div class="power-impact-grid">
        <article
          v-for="impact in snapshot.impacts"
          :key="impact.axis"
          :style="{
            '--power-axis': powerAxes.find((axis) => axis.id === impact.axis)
              ?.color,
          }"
        >
          <p>{{ powerAxes.find((axis) => axis.id === impact.axis)?.title }}</p>
          <h4>{{ impact.title }}</h4>
          <p>{{ impact.text }}</p>
        </article>
      </div>
      <p class="power-diagram-description">
        上方连线表示各权力来源共同作用于这一局面；下方三项是行政、群众经济和行动方面的政治后果，不是行政隶属关系。
      </p>
      <article
        id="power-actor-detail"
        class="power-actor-detail"
        aria-live="polite"
        aria-atomic="true"
      >
        <div class="power-actor-reading">
          <p class="place-kicker">{{ selected.status }}</p>
          <h4>{{ characterById(selected.characterId)?.name }}</h4>
          <p>{{ selected.explanation }}</p>
          <RouterLink
            :to="characterPath(selected.characterId)"
            class="place-text-link"
            >阅读人物档案 ↗</RouterLink
          >
          <div><EntityLinks :ids="selected.missionIds" kind="mission" /></div>
        </div>
        <div class="power-influence">
          <p>在这一截面中的权力支点</p>
          <dl>
            <div
              v-for="axis in powerAxes"
              :key="axis.id"
              :style="{ '--power-axis': axis.color }"
            >
              <dt>{{ axis.title }}</dt>
              <dd>
                <span class="power-influence-steps" aria-hidden="true"
                  ><i
                    v-for="step in 3"
                    :key="step"
                    :class="{ filled: selected.influence[axis.id] >= step }"
                  ></i></span
                ><span>{{
                  powerLevelLabels[selected.influence[axis.id]]
                }}</span>
              </dd>
            </div>
          </dl>
          <small
            >档位是叙事阅读辅助，不是历史统计、选票份额或定稿游戏数值；失去人物后仍可能显示其遗留关系的间接影响。</small
          >
        </div>
      </article>
      <div class="power-stage-missions">
        <span>对应剧情</span
        ><EntityLinks :ids="snapshot.missionIds" kind="mission" />
      </div>
    </div>
  </section>
</template>
