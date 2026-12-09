<script setup lang="ts">
import { computed, ref } from "vue";
import {
  partyDynamics,
  trendLevel,
  trendPath,
  trendX,
  trendY,
  type TrendKey,
} from "../data/party-dynamics";
import EntityLinks from "./EntityLinks.vue";
const stageIndex = ref(2);
const point = computed(() => partyDynamics.milestones[stageIndex.value]!);
const series = partyDynamics.metrics.map((metric) => ({
  ...metric,
  key: metric.id as TrendKey,
}));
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
        <p class="place-kicker">01 / DEVELOPMENT, POWER & DEPENDENCY</p>
        <h3>从建设到覆灭，哪些东西会留下？</h3>
      </div>
    </header>
    <div class="party-development-grid">
      <div class="party-chart-block">
        <div
          class="party-chart-scroll"
          role="region"
          aria-label="1963年至1972年以后的三线发展图，窄屏可横向滚动"
          tabindex="0"
        >
          <div class="party-chart-canvas">
            <p class="party-chart-axis-title">发展程度</p>
            <div class="party-trend-plot">
              <svg
                viewBox="0 0 1000 536"
                preserveAspectRatio="none"
                role="img"
                :aria-label="`社区建设、政党力量与犯罪经济依赖的相对趋势；当前阶段${point.label}，详见下方文字读数。`"
              >
                <line
                  v-for="value in [0, 20, 40, 60, 80, 100]"
                  :key="value"
                  x1="16"
                  x2="984"
                  :y1="trendY(value)"
                  :y2="trendY(value)"
                  class="party-chart-grid-line"
                />
                <line
                  x1="16"
                  x2="16"
                  y1="16"
                  y2="516"
                  class="party-chart-axis"
                />
                <line
                  x1="16"
                  x2="984"
                  y1="516"
                  y2="516"
                  class="party-chart-axis"
                />
                <line
                  v-for="event in partyDynamics.events"
                  :key="event.milestoneId"
                  :x1="trendX(event.position)"
                  :x2="trendX(event.position)"
                  y1="16"
                  y2="516"
                  class="party-chart-event-line"
                />
                <line
                  :x1="trendX(point.position)"
                  :x2="trendX(point.position)"
                  y1="16"
                  y2="516"
                  class="party-chart-cursor"
                />
                <path
                  v-for="metric in series"
                  :key="metric.id"
                  :data-trend="metric.id"
                  :d="trendPath(metric.key)"
                  fill="none"
                  :stroke="metric.color"
                  stroke-width="3.5"
                  :stroke-dasharray="metric.dash"
                  vector-effect="non-scaling-stroke"
                />
                <circle
                  v-for="metric in series.filter(
                    (item) => point.values[item.key] !== null,
                  )"
                  :key="metric.id"
                  :cx="trendX(point.position)"
                  :cy="trendY(point.values[metric.key]!)"
                  r="5"
                  :fill="metric.color"
                  stroke="var(--surface-deep)"
                  stroke-width="2"
                  vector-effect="non-scaling-stroke"
                />
              </svg>
            </div>
            <div class="party-curve-events" aria-label="关键转折">
              <span
                v-for="event in partyDynamics.events"
                :key="event.milestoneId"
                :style="{
                  left: `${trendX(event.position) / 10}%`,
                  top: `${event.row * 28}px`,
                }"
                :class="{ last: event.position > 94 }"
                >{{ event.label }}</span
              >
            </div>
            <div class="party-curve-years">
              <span>1963</span><span>1972+</span>
            </div>
          </div>
        </div>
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
        <p class="party-curve-caption">{{ partyDynamics.caption }}</p>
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
        <div class="party-stage-copy">
          <p class="place-kicker">{{ point.years }} / {{ point.label }}</p>
          <h4>{{ point.title }}</h4>
          <p class="party-stage-leadership">{{ point.leadership }}</p>
          <p>{{ point.summary }}</p>
        </div>
        <div>
          <dl>
            <template v-for="metric in series" :key="metric.id"
              ><dt>
                <span :style="{ background: metric.color }"></span
                >{{ metric.label }}
              </dt>
              <dd>
                {{ trendLevel(point.values[metric.key], metric.key) }}
              </dd></template
            >
          </dl>
          <EntityLinks :ids="point.missionIds" kind="mission" />
        </div>
      </article>
    </div>
  </section>
</template>
