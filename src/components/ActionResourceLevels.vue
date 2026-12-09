<script setup lang="ts">
import { computed, ref } from "vue";
import {
  coreActionLevels as content,
  createActionDemoState,
  currentActionLevel,
  setActionLevel,
  applyActionScenario,
  stopImmediatePursuit,
  type CoreMetricId,
} from "../data/core-action-levels";

const state = ref(createActionDemoState());
const focusedId = ref<"surveillance" | "reputation">("surveillance");
const selectedScenario = ref("");
const wantedFeedback = ref(
  "选择星级，查看当下的追捕表现及影响说明。这里不会自动修改监视或声望等级。",
);
const feedback = ref(
  "分别选择监视和声望等级，在同一屏比较政治压力与社区合作处境。",
);
const wantedSystem = content.systems.find((system) => system.id === "wanted")!;
const socialSystems = content.systems.filter(
  (system) => system.id !== "wanted",
);
const valueFor = (id: string) =>
  currentActionLevel(state.value, id as CoreMetricId);
const levelFor = (id: string) =>
  content.systems
    .find((system) => system.id === id)!
    .levels.find((level) => level.value === valueFor(id))!;
const currentTitle = (id: string) => levelFor(id).title;
const wantedLevel = computed(() => levelFor("wanted"));
const focusedSystem = computed(() =>
  socialSystems.find((system) => system.id === focusedId.value)!,
);
const focusedLevel = computed(() => levelFor(focusedId.value));
const scenarioDescription = computed(
  () =>
    content.scenarios.find((scenario) => scenario.id === selectedScenario.value)
      ?.description,
);
const wantedSurveillanceImpact = computed(
  () => wantedLevel.value.monitoringImpact,
);
const wantedReputationImpact = computed(
  () => wantedLevel.value.reputationImpact,
);
const contextLabel = computed(() => {
  const label = (list: readonly { id: string; label: string }[], id: string) =>
    list.find((item) => item.id === id)?.label || id;
  return `${label(content.contexts.districts, state.value.district)} · ${label(content.contexts.groups, state.value.group)} · 对${label(content.contexts.subjects, state.value.subject)}的评价`;
});

function chooseLevel(id: string, value: number) {
  state.value = setActionLevel(state.value, id as CoreMetricId, value);
  if (id === "wanted") {
    wantedFeedback.value = `已选择${value}星：${currentTitle("wanted")}。下方监视与声望保持原有选择，影响说明随星级刷新。`;
    return;
  }
  focusedId.value = id as "surveillance" | "reputation";
  selectedScenario.value = "";
  feedback.value = `已将${content.systems.find((system) => system.id === id)!.title}选为${value}级。另一项保留原值，可以继续组合阅读。`;
}
function focusSystem(id: string) {
  focusedId.value = id as "surveillance" | "reputation";
}
function changeContext(
  context: "district" | "group" | "subject",
  event: Event,
) {
  state.value = {
    ...state.value,
    [context]: (event.target as HTMLSelectElement).value,
  };
  focusedId.value = "reputation";
  selectedScenario.value = "";
  feedback.value =
    "已切换声望评价范围。不同街区、群体与评价对象分别保存阅读状态，Simone个人的信任不能替代PLP的组织声望。";
}
function loadScenario(id: string) {
  const wanted = state.value.wanted;
  state.value = { ...applyActionScenario(state.value, id), wanted };
  selectedScenario.value = id;
  feedback.value = content.scenarios.find(
    (scenario) => scenario.id === id,
  )!.lesson;
}
function endPursuit() {
  state.value = stopImmediatePursuit(state.value);
  wantedFeedback.value =
    "当前追捕结束，通缉归零，不保留犯罪记录。下方监视和声望保持你所选择的状态。";
}
function resetSocialStates() {
  state.value = { ...createActionDemoState(), wanted: state.value.wanted };
  focusedId.value = "surveillance";
  selectedScenario.value = "";
  feedback.value = "已重置监视与声望的阅读状态，保留上方手选的通缉星级。";
}
</script>

<template>
  <section
    id="core-action-levels"
    class="gp-section cal-root"
    aria-labelledby="core-action-levels-title"
  >
    <header class="cal-heading">
      <p class="gp-kicker">HEAT, SURVEILLANCE & REPUTATION</p>
      <h2 id="core-action-levels-title">{{ content.title }}</h2>
      <p class="cal-lead">{{ content.intro }}</p>
    </header>

    <section
      class="cal-module cal-wanted-module"
      aria-labelledby="core-wanted-title"
    >
      <header class="cal-module-heading">
        <p class="cal-kicker">ON THE STREETS / IMMEDIATE RESPONSE</p>
        <h3 id="core-wanted-title">通缉等级：眼前的追捕</h3>
        <p>
          选择星级查看即时后果。通缉采用GTA式即时反馈，脱离追捕后归零，不保留犯罪记录。
        </p>
      </header>
      <div class="cal-wanted-grid">
        <article
          class="cal-card cal-wanted-control"
          data-core-metric="wanted"
          :data-level="valueFor('wanted')"
        >
          <div class="cal-card-heading">
            <p class="cal-kicker">{{ wantedSystem.english }}</p>
            <h3>{{ wantedSystem.title }}</h3>
            <p>{{ wantedSystem.summary }}</p>
          </div>
          <div class="cal-grade-heading">
            <strong>{{ valueFor("wanted") }}<span> / 5</span></strong
            ><span>{{ wantedLevel.title }}</span>
          </div>
          <div class="cal-meter" role="group" aria-label="调整通缉等级">
            <button
              type="button"
              class="cal-zero"
              :aria-pressed="valueFor('wanted') === 0"
              :aria-label="`通缉0星：${wantedSystem.levels[0]!.title}`"
              @click="chooseLevel('wanted', 0)"
            >
              0<span>星</span>
            </button>
            <button
              v-for="step in 5"
              :key="step"
              type="button"
              class="cal-step"
              :class="{ 'is-filled': step <= valueFor('wanted') }"
              :aria-pressed="valueFor('wanted') === step"
              :aria-label="`通缉${step}星：${wantedSystem.levels.find((level) => level.value === step)!.title}`"
              @click="chooseLevel('wanted', step)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  class="cal-star"
                  d="m12 2.5 2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.34l-5.8 3.06 1.1-6.47L2.6 9.35l6.5-.95Z"
                /></svg
              ><span class="cal-step-number">{{ step }}</span>
            </button>
          </div>
          <p class="cal-scope">{{ wantedSystem.scope }}</p>
          <button type="button" class="cal-stop" @click="endPursuit">
            结束当前追捕 · 通缉归零
          </button>
          <p class="cal-wanted-feedback" aria-live="polite" aria-atomic="true">
            {{ wantedFeedback }}
          </p>
        </article>
        <article
          class="cal-current-level cal-wanted-detail"
          aria-live="polite"
          aria-atomic="true"
        >
          <p class="cal-kicker">
            {{ wantedLevel.english }} / {{ wantedLevel.value }} STARS
          </p>
          <h4>{{ wantedLevel.title }}</h4>
          <p class="cal-wanted-scene">{{ wantedLevel.scene }}</p>
          <dl>
            <dt>游戏内行为</dt>
            <dd>{{ wantedLevel.effect }}</dd>
            <dt>对监视的影响</dt>
            <dd>{{ wantedSurveillanceImpact }}</dd>
            <dt>对声望的影响</dt>
            <dd>{{ wantedReputationImpact }}</dd>
            <dt>可以怎样应对</dt>
            <dd>{{ wantedLevel.response }}</dd>
          </dl>
          <p class="cal-system-boundary">{{ wantedLevel.limits }}</p>
        </article>
      </div>
      <div class="cal-cause-grid">
        <section>
          <h4>什么会提高通缉</h4>
          <ul>
            <li v-for="item in wantedSystem.raise" :key="item">{{ item }}</li>
          </ul>
        </section>
        <section>
          <h4>怎样结束追捕</h4>
          <ul>
            <li v-for="item in wantedSystem.lower" :key="item">{{ item }}</li>
          </ul>
        </section>
      </div>
      <p class="cal-system-boundary">{{ wantedSystem.boundary }}</p>
    </section>

    <section
      class="cal-module cal-social-module"
      aria-labelledby="core-social-title"
    >
      <header class="cal-module-heading">
        <p class="cal-kicker">POLITICAL PRESSURE / COMMUNITY TRUST</p>
        <h3 id="core-social-title">监视与声望：组织怎样继续生活</h3>
        <p>
          两项等级独立选择。高监视可以与高声望并存，也可以在低监视下失去社区信任；自由组合，比较它们各自带来的处境。
        </p>
      </header>
      <div class="cal-cards" aria-label="分别选择监视和声望等级">
        <article
          v-for="system in socialSystems"
          :key="system.id"
          class="cal-card"
          :data-core-metric="system.id"
          :data-level="valueFor(system.id)"
          :class="{ 'is-focused': focusedId === system.id }"
        >
          <div class="cal-card-heading">
            <p class="cal-kicker">{{ system.english }}</p>
            <h3>{{ system.title }}</h3>
            <p>{{ system.summary }}</p>
          </div>
          <div class="cal-grade-heading">
            <strong>{{ valueFor(system.id) }}<span> / 5</span></strong
            ><span>{{ currentTitle(system.id) }}</span>
          </div>
          <div
            class="cal-meter"
            role="group"
            :aria-label="`调整${system.title}`"
          >
            <button
              type="button"
              class="cal-zero"
              :aria-pressed="valueFor(system.id) === 0"
              :aria-label="`${system.title}0级：${system.levels[0]!.title}`"
              @click="chooseLevel(system.id, 0)"
            >
              0<span>级</span>
            </button>
            <button
              v-for="step in 5"
              :key="step"
              type="button"
              class="cal-step"
              :class="{ 'is-filled': step <= valueFor(system.id) }"
              :aria-pressed="valueFor(system.id) === step"
              :aria-label="`${system.title}${step}级：${system.levels.find((level) => level.value === step)!.title}`"
              @click="chooseLevel(system.id, step)"
            >
              <svg
                v-if="system.id === 'surveillance'"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3.4" />
                <circle class="cal-pupil" cx="12" cy="12" r=".8" />
              </svg>
              <svg
                v-else
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="9" cy="7" r="3" />
                <path
                  d="M3 19v-2.5A5.5 5.5 0 0 1 8.5 11h1A5.5 5.5 0 0 1 15 16.5V19M16 4.5a3 3 0 0 1 0 5.7M18 12a5 5 0 0 1 3 4.5V19"
                />
              </svg>
              <span class="cal-step-number">{{ step }}</span>
            </button>
          </div>
          <p class="cal-scope">
            {{ system.id === "reputation" ? contextLabel : system.scope }}
          </p>
          <button
            type="button"
            class="cal-detail-trigger"
            :aria-pressed="focusedId === system.id"
            aria-controls="core-level-detail"
            @click="focusSystem(system.id)"
          >
            详细了解{{ system.title }} <span aria-hidden="true">↗</span>
          </button>
        </article>
      </div>

      <fieldset class="cal-reputation-context">
        <legend>声望：由谁评价，评价谁？</legend>
        <p>
          声望属于具体关系。切换范围后，显示该街区、该群体对当前对象的独立阅读状态。
        </p>
        <div class="cal-context-fields">
          <label for="core-reputation-district"
            >所在地区<select
              id="core-reputation-district"
              :value="state.district"
              @change="changeContext('district', $event)"
            >
              <option
                v-for="item in content.contexts.districts"
                :key="item.id"
                :value="item.id"
              >
                {{ item.label }}
              </option>
            </select></label
          >
          <label for="core-reputation-group"
            >评价群体<select
              id="core-reputation-group"
              :value="state.group"
              @change="changeContext('group', $event)"
            >
              <option
                v-for="item in content.contexts.groups"
                :key="item.id"
                :value="item.id"
              >
                {{ item.label }}
              </option>
            </select></label
          >
          <label for="core-reputation-subject"
            >评价对象<select
              id="core-reputation-subject"
              :value="state.subject"
              @change="changeContext('subject', $event)"
            >
              <option
                v-for="item in content.contexts.subjects"
                :key="item.id"
                :value="item.id"
              >
                {{ item.label }}
              </option>
            </select></label
          >
        </div>
      </fieldset>

      <section
        class="cal-scenarios"
        aria-labelledby="core-level-scenarios-title"
      >
        <p class="cal-kicker">COMBINE THE TWO / READ THE CONSEQUENCES</p>
        <h3 id="core-level-scenarios-title">你的组织，正处在怎样的城市中？</h3>
        <p>
          下方按你手选的监视与声望呈现各自后果。情境按钮只载入这两项的阅读组合，保留上方通缉星级。
        </p>
        <div
          class="cal-scenario-buttons"
          role="group"
          aria-label="载入监视和声望的阅读组合"
        >
          <button
            v-for="scenario in content.scenarios"
            :key="scenario.id"
            type="button"
            :aria-pressed="selectedScenario === scenario.id"
            :title="scenario.description"
            @click="loadScenario(scenario.id)"
          >
            {{ scenario.title }}
          </button>
        </div>
        <div class="cal-feedback" aria-live="polite" aria-atomic="true">
          <dl class="cal-state-summary">
            <div
              v-for="system in socialSystems"
              :key="system.id"
              :data-summary-metric="system.id"
            >
              <dt>{{ system.title }}</dt>
              <dd>
                <strong>{{ valueFor(system.id) }}</strong
                ><span> / 5 · {{ currentTitle(system.id) }}</span>
                <p class="cal-combination-effect">
                  {{ levelFor(system.id).effect }}
                </p>
              </dd>
            </div>
          </dl>
          <p v-if="scenarioDescription" class="cal-scenario-description">
            {{ scenarioDescription }}
          </p>
          <p>{{ feedback }}</p>
        </div>
        <div class="cal-scenario-actions">
          <button type="button" class="cal-reset" @click="resetSocialStates">
            重置监视与声望</button
          ><span
            >等级选择用于组合阅读，不是一次新的犯罪或政治行动，也不会自动联动改写另一项。</span
          >
        </div>
      </section>

      <article
        id="core-level-detail"
        class="cal-detail"
        :data-detail-metric="focusedId"
        aria-live="polite"
        aria-atomic="true"
      >
        <header class="cal-detail-header">
          <p class="cal-kicker">{{ focusedSystem.english }} / LEVEL BY LEVEL</p>
          <h3>{{ focusedSystem.question }}</h3>
          <p>{{ focusedSystem.scope }}</p>
        </header>
        <div class="cal-detail-grid">
          <nav
            class="cal-level-index"
            :aria-label="`${focusedSystem.title}分级说明`"
          >
            <button
              v-for="level in focusedSystem.levels"
              :key="level.value"
              type="button"
              :aria-pressed="valueFor(focusedId) === level.value"
              aria-controls="core-current-level"
              @click="chooseLevel(focusedId, level.value)"
            >
              <span class="cal-level-number">{{ level.value }}</span
              ><span
                ><strong>{{ level.title }}</strong
                ><small>{{ level.english }}</small></span
              >
            </button>
          </nav>
          <div id="core-current-level" class="cal-current-level">
            <p class="cal-kicker">
              LEVEL {{ focusedLevel.value }} / {{ focusedLevel.english }}
            </p>
            <h4>{{ focusedLevel.title }}</h4>
            <dl>
              <dt>在游戏中看见什么</dt>
              <dd>{{ focusedLevel.scene }}</dd>
              <dt>直接影响</dt>
              <dd>{{ focusedLevel.effect }}</dd>
              <dt>可以怎样应对</dt>
              <dd>{{ focusedLevel.response }}</dd>
              <dt>仍需注意的边界</dt>
              <dd>{{ focusedLevel.limits }}</dd>
            </dl>
          </div>
        </div>
        <div class="cal-cause-grid">
          <section>
            <h4>为什么会上升</h4>
            <ul>
              <li v-for="item in focusedSystem.raise" :key="item">
                {{ item }}
              </li>
            </ul>
          </section>
          <section>
            <h4>
              {{
                focusedId === "reputation"
                  ? "哪些行为会损害信任"
                  : "怎样降低或承受压力"
              }}
            </h4>
            <ul>
              <li v-for="item in focusedSystem.lower" :key="item">
                {{ item }}
              </li>
            </ul>
          </section>
        </div>
        <p class="cal-system-boundary">{{ focusedSystem.boundary }}</p>
      </article>
    </section>
    <ul class="cal-comparison">
      <li v-for="item in content.comparison" :key="item">{{ item }}</li>
    </ul>
    <p class="cal-closing">{{ content.closing }}</p>
    <p class="cal-boundary">{{ content.boundary }}</p>
  </section>
</template>
