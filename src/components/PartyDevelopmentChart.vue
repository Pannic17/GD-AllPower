<script setup lang="ts">
import { computed, ref } from "vue";
import {
  chartModes,
  partyDynamics,
  trendLevel,
  trendPath,
  type TrendKey,
} from "../data/party-dynamics";
import EntityLinks from "./EntityLinks.vue";
const stageIndex = ref(2);
const mode = ref("community");
const point = computed(() => partyDynamics.milestones[stageIndex.value]!);
const currentMode = computed(() =>
  chartModes.find((item) => item.id === mode.value)!,
);
const series = computed(() =>
  currentMode.value.keys.map((key) => ({
    ...partyDynamics.metrics.find((metric) => metric.id === key)!,
    key,
  })),
);
const axisTicks = [0, 5, 10, partyDynamics.milestones.length - 1];
const x = (index: number) =>
  16 + (index / (partyDynamics.milestones.length - 1)) * 968;
const y = (value: number) => 288 - value * 2.7;
function pointValue(key: TrendKey) {
  return point.value.values[key];
}
function shift(step: number) {
  stageIndex.value = Math.max(
    0,
    Math.min(partyDynamics.milestones.length - 1, stageIndex.value + step),
  );
}
</script>
<template>
  <section id="party-development" class="party-lab-module party-development">
    <header class="party-lab-heading">
      <div>
        <p class="place-kicker">01 / A PARTY IS MORE THAN ITS LEADERS</p>
        <h3>从建设到覆灭，哪些东西会留下？</h3>
      </div>
      <div class="party-lab-segment" role="group" aria-label="选择发展曲线">
        <button
          v-for="item in chartModes"
          :key="item.id"
          type="button"
          :aria-pressed="mode === item.id"
          @click="mode = item.id"
        >
          {{ item.label }}
        </button>
      </div>
    </header>
    <div class="party-development-grid">
      <div class="party-chart-block">
        <ul class="party-chart-legend" aria-label="曲线图例">
          <li v-for="metric in series" :key="metric.id">
            <span
              :style="{
                borderColor: metric.color,
                borderTopStyle: metric.dash ? 'dashed' : 'solid',
              }"
            ></span
            >{{ metric.label }}
          </li>
        </ul>
        <div class="party-trend-plot">
          <div class="party-chart-y" aria-hidden="true">
            <span>高</span><span>中</span><span>低</span>
          </div>
          <svg
            viewBox="0 0 1000 306"
            preserveAspectRatio="none"
            role="img"
            :aria-label="`${currentMode.label}的游戏叙事趋势；阶段${point.label}，详见下方文字读数与事件说明。`"
          >
            <line
              v-for="value in [0, 25, 50, 75, 100]"
              :key="value"
              x1="16"
              x2="984"
              :y1="y(value)"
              :y2="y(value)"
              class="party-chart-grid-line"
            />
            <line
              :x1="x(stageIndex)"
              :x2="x(stageIndex)"
              y1="10"
              y2="291"
              class="party-chart-cursor"
            />
            <path
              v-for="metric in series"
              :key="metric.id"
              :d="trendPath(metric.key)"
              fill="none"
              :stroke="metric.color"
              stroke-width="3"
              :stroke-dasharray="metric.dash"
              vector-effect="non-scaling-stroke"
            />
            <circle
              v-for="metric in series.filter(
                (item) => pointValue(item.key) !== null,
              )"
              :key="metric.id"
              :cx="x(stageIndex)"
              :cy="y(pointValue(metric.key)!)"
              r="6"
              :fill="metric.color"
              stroke="var(--surface-deep)"
              stroke-width="2"
              vector-effect="non-scaling-stroke"
            />
          </svg>
        </div>
        <div class="party-chart-x" aria-hidden="true">
          <span
            v-for="index in axisTicks"
            :key="index"
            :style="{ left: `${x(index) / 10}%` }"
            :class="{
              first: index === 0,
              last: index === partyDynamics.milestones.length - 1,
            }"
            >{{
              index === partyDynamics.milestones.length - 1
                ? "M60"
                : partyDynamics.milestones[index]!.label
            }}</span
          >
        </div>
        <div class="party-chart-scrubber">
          <button
            type="button"
            aria-label="上一个叙事阶段"
            :disabled="stageIndex === 0"
            @click="shift(-1)"
          >
            ←</button
          ><label for="party-stage"
            >拖动时间，阅读转折<input
              id="party-stage"
              v-model.number="stageIndex"
              type="range"
              :min="0"
              :max="partyDynamics.milestones.length - 1"
              step="1"
              :aria-valuetext="`${point.years}，${point.label}`" /></label
          ><button
            type="button"
            aria-label="下一个叙事阶段"
            :disabled="stageIndex === partyDynamics.milestones.length - 1"
            @click="shift(1)"
          >
            →
          </button>
        </div>
        <label class="party-chart-jump" for="party-stage-jump"
          >跳至事件<select id="party-stage-jump" v-model.number="stageIndex">
            <option
              v-for="(milestone, index) in partyDynamics.milestones"
              :key="milestone.id"
              :value="index"
            >
              {{ milestone.years }} / {{ milestone.label }}
            </option>
          </select></label
        >
        <p class="party-lab-note">{{ partyDynamics.chartNote }}</p>
      </div>
      <article
        class="party-stage-readout"
        aria-live="polite"
        aria-atomic="true"
      >
        <p class="place-kicker">{{ point.years }} / {{ point.label }}</p>
        <h4>{{ point.title }}</h4>
        <p class="party-stage-leadership">{{ point.leadership }}</p>
        <p>{{ point.summary }}</p>
        <dl>
          <template v-for="metric in series" :key="metric.id"
            ><dt>
              <span :style="{ background: metric.color }"></span
              >{{ metric.label }}
            </dt>
            <dd>
              {{ trendLevel(pointValue(metric.key), metric.key) }}
            </dd></template
          >
        </dl>
        <EntityLinks :ids="point.missionIds" kind="mission" />
      </article>
    </div>
  </section>
</template>
