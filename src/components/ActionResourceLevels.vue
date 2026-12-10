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
  type ReputationAudienceId,
} from "../data/core-action-levels";

type SocialFocusId = "surveillance" | ReputationAudienceId;
const state = ref(createActionDemoState());
const focusedId = ref<SocialFocusId>("surveillance");
const selectedScenario = ref("");
const wantedFeedback = ref(
  "选择星级，查看即时追捕及影响说明。再次点击当前星级可结束追捕，不会修改下方监视或声望。",
);
const feedback = ref(
  "监视与四类声望分别选择，在同一屏比较政治压力与不同社会力量的评价。",
);
const wantedSystem = content.systems.find((system) => system.id === "wanted")!;
const surveillanceSystem = content.systems.find(
  (system) => system.id === "surveillance",
)!;
const reputationSystem = content.systems.find(
  (system) => system.id === "reputation",
)!;
const audiences = content.reputationAudiences;
type ScenarioEntry = (typeof content.scenarios)[number] & {
  kind?: "reading" | "story-stage";
  missionId?: string;
  stageLabel?: string;
};
const scenarios = content.scenarios as ScenarioEntry[];
const selectedPreset = computed(() =>
  scenarios.find((scenario) => scenario.id === selectedScenario.value),
);
const scenarioGroups = computed(() =>
  [
    {
      kind: "story-stage",
      title: "剧情阶段",
      description: "载入故事节点的监视与四类声望，比较组织所处的政治环境。",
      items: scenarios.filter((scenario) => scenario.kind === "story-stage"),
    },
    {
      kind: "reading",
      title: "自由组合示例",
      description: "用独立设定的等级组合，观察不同社会评价怎样并存。",
      items: scenarios.filter((scenario) => scenario.kind !== "story-stage"),
    },
  ].filter((group) => group.items.length > 0),
);
const valueFor = (id: string, audienceId?: string) =>
  currentActionLevel(
    state.value,
    id as CoreMetricId,
    audienceId as ReputationAudienceId | undefined,
  );
const definitionFor = (id: string, audienceId?: string) =>
  id === "reputation" && audienceId
    ? audiences.find((audience) => audience.id === audienceId)!
    : content.systems.find((system) => system.id === id)!;
const levelFor = (id: string, audienceId?: string) =>
  definitionFor(id, audienceId).levels.find(
    (level) => level.value === valueFor(id, audienceId),
  )!;
const wantedLevel = computed(() =>
  wantedSystem.levels.find((level) => level.value === valueFor("wanted"))!,
);
const focusedIsSurveillance = computed(
  () => focusedId.value === "surveillance",
);
const focusedAudience = computed(() =>
  audiences.find((audience) => audience.id === focusedId.value),
);
const focusedDefinition = computed(() =>
  focusedIsSurveillance.value ? surveillanceSystem : focusedAudience.value!,
);
const focusedGeneral = computed(() =>
  focusedIsSurveillance.value ? surveillanceSystem : reputationSystem,
);
const focusedLevels = computed(() =>
  focusedDefinition.value.levels.filter((level) => level.value >= 1),
);
const focusedValue = computed(() =>
  focusedIsSurveillance.value
    ? valueFor("surveillance")
    : valueFor("reputation", focusedId.value),
);
const focusedLevel = computed(() =>
  focusedLevels.value.find((level) => level.value === focusedValue.value)!,
);
const scenarioDescription = computed(
  () =>
    content.scenarios.find((scenario) => scenario.id === selectedScenario.value)
      ?.description,
);
const monitoringResponse = computed(() =>
  content.monitoringResponses.find(
    (response) => response.value === valueFor("surveillance"),
  )!,
);

function chooseLevel(id: string, value: number, audienceId?: string) {
  if (id === "wanted" && valueFor(id) === value) {
    endPursuit();
    return;
  }
  state.value = setActionLevel(
    state.value,
    id as CoreMetricId,
    value,
    audienceId as ReputationAudienceId | undefined,
  );
  if (id === "wanted") {
    wantedFeedback.value = `已选择${value}星：${wantedLevel.value.title}。下方监视与四类声望保持原有选择。再次点击当前星级可归零。`;
    return;
  }
  focusedId.value =
    id === "surveillance"
      ? "surveillance"
      : (audienceId as ReputationAudienceId);
  selectedScenario.value = "";
  feedback.value = `已将${definitionFor(id, audienceId).title}选为${value}级。其余等级保持原值，组合后果已刷新。`;
}
function focusDetails(id: string) {
  focusedId.value = id as SocialFocusId;
}
function chooseFocusedLevel(value: number) {
  chooseLevel(
    focusedIsSurveillance.value ? "surveillance" : "reputation",
    value,
    focusedIsSurveillance.value ? undefined : focusedId.value,
  );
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
    "当前追捕结束，通缉归零，不保留犯罪记录。监视与四类声望保持你所选择的状态。";
}
function resetSocialStates() {
  state.value = { ...createActionDemoState(), wanted: state.value.wanted };
  focusedId.value = "surveillance";
  selectedScenario.value = "";
  feedback.value = "监视与四类声望均已恢复初始等级，保留上方手选的通缉星级。";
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
              v-for="step in 5"
              :key="step"
              type="button"
              class="cal-step"
              :class="{ 'is-filled': step <= valueFor('wanted') }"
              :aria-pressed="valueFor('wanted') === step"
              :aria-label="`通缉${step}星：${wantedSystem.levels.find((level) => level.value === step)!.title}${valueFor('wanted') === step ? '；再次选择结束追捕' : ''}`"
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
          <p class="cal-meter-hint">{{ wantedSystem.interactionHelp }}</p>
          <p class="cal-scope">{{ wantedSystem.scope }}</p>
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
            <dd>{{ wantedLevel.monitoringImpact }}</dd>
            <dt>对声望的影响</dt>
            <dd>{{ wantedLevel.reputationImpact }}</dd>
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
        <p class="cal-kicker">POLITICAL PRESSURE / FOUR FIELDS OF REPUTATION</p>
        <h3 id="core-social-title">一份监视，四种社会评价</h3>
        <p>
          Simone与政党共用监视和声望。监视只有一个等级，声望分为四类，同时呈现、分别选择；社区的信任、盟友的认可、政商评价与执法机构的态度可以各不相同。
        </p>
      </header>
      <div class="cal-indicator-panels cal-social-cards">
        <article
          class="cal-card cal-surveillance-card"
          data-core-metric="surveillance"
          :data-level="valueFor('surveillance')"
        >
          <div class="cal-card-heading">
            <p class="cal-kicker">{{ surveillanceSystem.english }}</p>
            <h3>{{ surveillanceSystem.title }}</h3>
            <p>{{ surveillanceSystem.summary }}</p>
          </div>
          <div class="cal-surveillance-controls">
            <div class="cal-grade-heading">
              <strong>{{ valueFor("surveillance") }}<span> / 5</span></strong
              ><span>{{ levelFor("surveillance").title }}</span>
            </div>
            <div class="cal-meter" role="group" aria-label="调整共用监视等级">
              <button
                v-for="step in 5"
                :key="step"
                type="button"
                class="cal-step"
                :class="{ 'is-filled': step <= valueFor('surveillance') }"
                :aria-pressed="valueFor('surveillance') === step"
                :aria-label="`监视${step}级：${surveillanceSystem.levels.find((level) => level.value === step)!.title}`"
                @click="chooseLevel('surveillance', step)"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3.4" />
                  <circle class="cal-pupil" cx="12" cy="12" r=".8" /></svg
                ><span class="cal-step-number">{{ step }}</span>
              </button>
            </div>
            <p class="cal-meter-hint">1—5级单独选择，重复点击保持当前等级。</p>
          </div>
          <p class="cal-card-effect">{{ levelFor("surveillance").effect }}</p>
          <dl class="cal-monitoring-responses">
            <div>
              <dt>政府和商业的当前反应</dt>
              <dd>{{ monitoringResponse.governmentBusiness }}</dd>
            </div>
            <div>
              <dt>FBI和警方的当前反应</dt>
              <dd>{{ monitoringResponse.fbiPolice }}</dd>
            </div>
          </dl>
          <button
            type="button"
            class="cal-detail-trigger"
            :aria-pressed="focusedId === 'surveillance'"
            aria-controls="core-level-detail"
            @click="focusDetails('surveillance')"
          >
            详细了解监视等级 <span aria-hidden="true">↗</span>
          </button>
        </article>
        <article
          class="cal-card cal-reputation-main"
          data-resource-family="reputation"
        >
          <div class="cal-card-heading">
            <p class="cal-kicker">FOUR AUDIENCES / SHARED REPUTATION</p>
            <h3>声望等级</h3>
            <p>
              四类评价始终同时显示，各自选择1—5级；主角与政党共同面对这些评价，调整一类不会覆盖其余等级。
            </p>
          </div>
          <div
            class="cal-reputation-grid"
            aria-label="四类声望，同时显示并独立选择"
          >
            <article
              v-for="audience in audiences"
              :key="audience.id"
              class="cal-card cal-reputation-card cal-reputation-row"
              data-core-metric="reputation"
              :data-reputation-audience="audience.id"
              :data-level="valueFor('reputation', audience.id)"
            >
              <div class="cal-audience-heading">
                <h4>{{ audience.title }}</h4>
                <span
                  ><strong>{{ valueFor("reputation", audience.id) }}</strong> /
                  5 · {{ levelFor("reputation", audience.id).title }}</span
                >
              </div>
              <div
                class="cal-meter"
                role="group"
                :aria-label="`调整${audience.title}声望`"
              >
                <button
                  v-for="step in 5"
                  :key="step"
                  type="button"
                  class="cal-step"
                  :class="{
                    'is-filled': step <= valueFor('reputation', audience.id),
                  }"
                  :aria-pressed="valueFor('reputation', audience.id) === step"
                  :aria-label="`${audience.title}${step}级：${audience.levels.find((level) => level.value === step)!.title}`"
                  @click="chooseLevel('reputation', step, audience.id)"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <circle cx="9" cy="7" r="3" />
                    <path
                      d="M3 19v-2.5A5.5 5.5 0 0 1 8.5 11h1A5.5 5.5 0 0 1 15 16.5V19M16 4.5a3 3 0 0 1 0 5.7M18 12a5 5 0 0 1 3 4.5V19"
                    /></svg
                  ><span class="cal-step-number">{{ step }}</span>
                </button>
              </div>
              <p class="cal-card-effect">
                {{ levelFor("reputation", audience.id).effect }}
              </p>
              <button
                type="button"
                class="cal-detail-trigger"
                :aria-pressed="focusedId === audience.id"
                aria-controls="core-level-detail"
                @click="focusDetails(audience.id)"
              >
                查看{{ audience.title }}分级 <span aria-hidden="true">↗</span>
              </button>
            </article>
          </div>
          <p class="cal-main-card-note">
            四类声望最低为1级，重复选择保持当前等级，不会清零。
          </p>
        </article>
      </div>

      <section
        class="cal-scenarios"
        aria-labelledby="core-level-scenarios-title"
      >
        <p class="cal-kicker">FIVE READINGS / ONE POLITICAL FIELD</p>
        <h3 id="core-level-scenarios-title">
          从剧情节点出发，也可以自由组合。
        </h3>
        <p>
          选择剧情阶段或自由组合示例，一次载入监视与四类声望；上方通缉保持你的选择，下方并列呈现五项后果。
        </p>
        <div
          v-for="group in scenarioGroups"
          :key="group.kind"
          class="cal-preset-group"
          :data-preset-kind="group.kind"
        >
          <header>
            <h4>{{ group.title }}</h4>
            <p>{{ group.description }}</p>
          </header>
          <div
            class="cal-scenario-buttons"
            role="group"
            :aria-label="`载入${group.title}`"
          >
            <button
              v-for="scenario in group.items"
              :key="scenario.id"
              type="button"
              :aria-pressed="selectedScenario === scenario.id"
              :title="scenario.description"
              :data-scenario-id="scenario.id"
              :data-scenario-kind="scenario.kind || 'reading'"
              :data-preset-id="scenario.id"
              :data-preset-kind="scenario.kind"
              :data-preset-mission="scenario.missionId"
              @click="loadScenario(scenario.id)"
            >
              <span class="cal-preset-kind">{{
                scenario.kind === "story-stage" ? "剧情节点" : "自由组合示例"
              }}</span><strong>{{ scenario.title }}</strong
              ><small v-if="scenario.stageLabel || scenario.missionId">{{
                [scenario.stageLabel, scenario.missionId]
                  .filter(Boolean)
                  .join(" · ")
              }}</small>
            </button>
          </div>
        </div>
        <div class="cal-feedback" aria-live="polite" aria-atomic="true">
          <dl class="cal-state-summary">
            <div data-summary-metric="surveillance">
              <dt>{{ surveillanceSystem.title }}</dt>
              <dd>
                <strong>{{ valueFor("surveillance") }}</strong><span>
                  / 5 · {{ levelFor("surveillance").title }}</span
                >
                <p class="cal-combination-effect">
                  {{ levelFor("surveillance").effect }}
                </p>
              </dd>
            </div>
            <div
              v-for="audience in audiences"
              :key="audience.id"
              data-summary-metric="reputation"
              :data-reputation-audience="audience.id"
            >
              <dt>{{ audience.title }}</dt>
              <dd>
                <strong>{{ valueFor("reputation", audience.id) }}</strong><span>
                  / 5 · {{ levelFor("reputation", audience.id).title }}</span
                >
                <p class="cal-combination-effect">
                  {{ levelFor("reputation", audience.id).effect }}
                </p>
                <p
                  v-if="audience.id === 'government-business'"
                  class="cal-institution-response"
                >
                  <span>当前监视反应</span
                  >{{ monitoringResponse.governmentBusiness }}
                </p>
                <p
                  v-if="audience.id === 'fbi-police'"
                  class="cal-institution-response"
                >
                  <span>当前监视反应</span>{{ monitoringResponse.fbiPolice }}
                </p>
              </dd>
            </div>
          </dl>
          <div
            v-if="selectedPreset"
            class="cal-selected-preset"
            :data-selected-preset-kind="selectedPreset.kind || 'reading'"
          >
            <p class="cal-preset-kind">
              {{
                selectedPreset.kind === "story-stage"
                  ? "剧情节点"
                  : "自由组合示例"
              }}<span v-if="selectedPreset.stageLabel">
                · {{ selectedPreset.stageLabel }}</span
              ><span v-if="selectedPreset.missionId">
                · {{ selectedPreset.missionId }}</span
              >
            </p>
            <h4>{{ selectedPreset.title }}</h4>
            <p class="cal-scenario-description">{{ scenarioDescription }}</p>
          </div>
          <p>{{ feedback }}</p>
        </div>
        <div class="cal-scenario-actions">
          <button type="button" class="cal-reset" @click="resetSocialStates">
            重置监视与四类声望</button
          ><span>等级选择用于组合阅读，单项选择不会自动联动改写其它等级。</span>
        </div>
      </section>

      <article
        id="core-level-detail"
        class="cal-detail"
        :data-detail-metric="
          focusedIsSurveillance ? 'surveillance' : 'reputation'
        "
        :data-reputation-audience="
          focusedIsSurveillance ? undefined : focusedId
        "
        aria-live="polite"
        aria-atomic="true"
      >
        <header class="cal-detail-header">
          <p class="cal-kicker">
            {{ focusedDefinition.english }} / LEVEL BY LEVEL
          </p>
          <h3>{{ focusedDefinition.title }}：逐级了解</h3>
          <p>
            {{
              focusedIsSurveillance
                ? surveillanceSystem.scope
                : focusedAudience!.summary
            }}
          </p>
        </header>
        <div class="cal-detail-grid">
          <nav
            class="cal-level-index"
            :aria-label="`${focusedDefinition.title}分级说明`"
          >
            <button
              v-for="level in focusedLevels"
              :key="level.value"
              type="button"
              :aria-pressed="focusedValue === level.value"
              aria-controls="core-current-level"
              @click="chooseFocusedLevel(level.value)"
            >
              <span class="cal-level-number">{{ level.value }}</span><span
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
              <li v-for="item in focusedGeneral.raise" :key="item">
                {{ item }}
              </li>
            </ul>
          </section>
          <section>
            <h4>
              {{
                focusedIsSurveillance
                  ? "怎样降低或承受压力"
                  : "哪些行为会损害评价"
              }}
            </h4>
            <ul>
              <li v-for="item in focusedGeneral.lower" :key="item">
                {{ item }}
              </li>
            </ul>
          </section>
        </div>
        <p class="cal-system-boundary">{{ focusedGeneral.boundary }}</p>
      </article>
    </section>
    <ul class="cal-comparison">
      <li v-for="item in content.comparison" :key="item">{{ item }}</li>
    </ul>
    <p class="cal-closing">{{ content.closing }}</p>
    <p class="cal-boundary">{{ content.boundary }}</p>
  </section>
</template>
