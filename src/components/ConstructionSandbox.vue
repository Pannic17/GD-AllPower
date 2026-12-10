<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import { RouterLink } from "vue-router";
import { assetUrl } from "../data/archive";
import {
  constructionSandbox as data,
  constructionProjects,
  CONSTRUCTION_BUDGET,
  PERSONAL_EXPENSE,
  createConstructionState,
  transferConstructionFunds,
  spendPersonalFunds,
  investInProject,
  readProjectFunding,
  readConstructionTotals,
  type ConstructionProjectId,
  type ConstructionActionResult,
} from "../data/construction-sandbox";

const state = ref(createConstructionState());
const selected = ref<ConstructionProjectId>("clinic");
const transferAmount = ref<number | string>(2500);
const investmentAmount = ref<number | string>(500);
const feedback = ref("本轮预算全部在个人资金中，先决定要转入组织多少。");
const feedbackSource = ref<"finance" | "project">("finance");
const scene = ref<HTMLElement>();
const current = computed(() => readProjectFunding(state.value, selected.value));
const projects = computed(() =>
  constructionProjects.map((project) =>
    readProjectFunding(state.value, project.id),
  ),
);
const totals = computed(() => readConstructionTotals(state.value));
const allocations = computed(() => [
  { id: "personal", label: "个人余额", amount: state.value.personal },
  { id: "organization", label: "组织余额", amount: state.value.organization },
  { id: "invested", label: "项目已投入", amount: totals.value.invested },
  { id: "spent", label: "个人已消费", amount: totals.value.personalSpent },
]);
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const money = (amount: number) => currency.format(amount);
function record(
  result: ConstructionActionResult,
  source: "finance" | "project",
) {
  state.value = result.state;
  feedback.value = result.message;
  feedbackSource.value = source;
}
function transfer() {
  record(
    transferConstructionFunds(state.value, Number(transferAmount.value)),
    "finance",
  );
}
function consume() {
  record(spendPersonalFunds(state.value), "finance");
}
async function invest(amount: number) {
  const before = current.value.stageIndex;
  const result = investInProject(state.value, selected.value, amount);
  record(result, "project");
  if (!result.ok || current.value.stageIndex === before) return;
  await nextTick();
  const bounds = scene.value?.getBoundingClientRect();
  if (
    bounds &&
    (bounds.bottom < 0 ||
      bounds.top < -bounds.height / 2 ||
      bounds.top > window.innerHeight)
  )
    scene.value?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "center",
    });
}
function buildNext() {
  if (current.value.nextStage) void invest(current.value.remainingToNext);
}
function selectProject(id: ConstructionProjectId) {
  selected.value = id;
  if (feedbackSource.value === "project") feedback.value = "";
}
function reset() {
  state.value = createConstructionState();
  selected.value = "clinic";
  transferAmount.value = 2500;
  investmentAmount.value = 500;
  feedback.value = "预算和所有项目已重置，可以尝试另一种分配。";
  feedbackSource.value = "finance";
}
</script>

<template>
  <section
    id="money-construction"
    class="construction-sandbox"
    aria-labelledby="construction-title"
  >
    <header class="construction-heading">
      <p class="gp-kicker">A FINITE BUDGET / A CHANGING NEIGHBORHOOD</p>
      <h3 id="construction-title">{{ data.title }}</h3>
      <p>{{ data.intro }}</p>
    </header>
    <div class="construction-finances">
      <div class="construction-budget-heading">
        <h4>
          本轮预算 <strong>{{ money(CONSTRUCTION_BUDGET) }}</strong>
        </h4>
        <button
          type="button"
          class="construction-reset"
          data-construction-action="reset"
          @click="reset"
        >
          重新分配
        </button>
      </div>
      <dl class="construction-balances">
        <div data-money-balance="personal" :data-value="state.personal">
          <dt>个人资金</dt>
          <dd>{{ money(state.personal) }}</dd>
        </div>
        <div data-money-balance="organization" :data-value="state.organization">
          <dt>组织资金</dt>
          <dd>{{ money(state.organization) }}</dd>
        </div>
      </dl>
      <div class="construction-finance-controls">
        <form class="construction-transfer" @submit.prevent="transfer">
          <label for="construction-transfer-amount">从个人资金转入组织</label>
          <div class="construction-input-row">
            <input
              id="construction-transfer-amount"
              v-model.number="transferAmount"
              type="number"
              min="1"
              :max="state.personal"
              step="1"
              required
              inputmode="numeric"
            />
            <button
              type="submit"
              data-construction-action="transfer"
              :disabled="state.personal === 0"
            >
              转入组织资金
            </button>
          </div>
        </form>
        <button
          type="button"
          class="construction-personal-expense"
          data-construction-action="consume"
          :disabled="state.personal < PERSONAL_EXPENSE"
          @click="consume"
        >
          个人生活与交通 · {{ money(PERSONAL_EXPENSE) }}
        </button>
      </div>
      <p
        v-if="feedbackSource === 'finance'"
        class="construction-feedback"
        role="status"
      >
        {{ feedback }}
      </p>
      <div
        class="construction-allocation"
        role="img"
        :aria-label="
          allocations
            .map((item) => `${item.label}${money(item.amount)}`)
            .join('，')
        "
      >
        <span
          v-for="item in allocations"
          :key="item.id"
          :data-allocation="item.id"
          :style="{ width: `${(item.amount / CONSTRUCTION_BUDGET) * 100}%` }"
        ></span>
      </div>
      <ul class="construction-allocation-key">
        <li
          v-for="item in allocations"
          :key="item.id"
          :data-allocation="item.id"
        >
          <span>{{ item.label }}</span><strong>{{ money(item.amount) }}</strong>
        </li>
      </ul>
    </div>

    <div
      class="construction-project-list"
      role="group"
      aria-label="选择建设项目"
    >
      <button
        v-for="entry in projects"
        :key="entry.project.id"
        type="button"
        :data-construction-project="entry.project.id"
        :aria-pressed="selected === entry.project.id"
        aria-controls="construction-current-project"
        @click="selectProject(entry.project.id)"
      >
        <img
          :src="assetUrl(entry.stage.image)"
          alt=""
          width="724"
          height="724"
          loading="lazy"
        />
        <span
          ><strong>{{ entry.project.title }}</strong
          ><small>{{ entry.stage.title }}</small
          ><small>累计 {{ money(entry.invested) }}</small></span
        >
      </button>
    </div>

    <div
      id="construction-current-project"
      class="construction-project-layout"
      :data-current-project="selected"
      :data-current-stage="current.stageIndex"
    >
      <figure ref="scene" class="construction-scene">
        <div class="construction-stage-images">
          <img
            v-for="(stage, index) in current.project.stages"
            :key="`${selected}-${stage.id}`"
            class="construction-stage-image"
            :class="{ 'is-current': current.stageIndex === index }"
            :src="assetUrl(stage.image)"
            :alt="
              current.stageIndex === index
                ? `${current.project.title}：${stage.title}`
                : ''
            "
            :aria-hidden="current.stageIndex !== index"
            width="724"
            height="724"
            decoding="async"
          />
          <span class="construction-scene-label">{{
            current.nextStage && current.invested > current.stage.threshold
              ? "建设进行中"
              : current.stage.title
          }}</span>
        </div>
        <figcaption>同一地点，随着实际投入逐步改善。</figcaption>
      </figure>
      <div class="construction-project-panel">
        <p class="gp-kicker">
          {{ current.project.title }} / STAGE {{ current.stageIndex + 1 }}
        </p>
        <h4>{{ current.stage.title }}</h4>
        <p>{{ current.stage.description }}</p>
        <p class="construction-capacity">
          场所准备：{{ current.stage.capacity }}
        </p>
        <ol class="construction-stage-list" aria-label="项目建设阶段">
          <li
            v-for="(stage, index) in current.project.stages"
            :key="stage.id"
            :class="{
              'is-reached': current.stageIndex >= index,
              'is-current': current.stageIndex === index,
            }"
            :aria-current="current.stageIndex === index ? 'step' : undefined"
          >
            <strong>{{ stage.title }}</strong><span
              >累计 {{ money(stage.threshold) }}</span
            >
          </li>
        </ol>
        <div
          class="construction-progress"
          role="progressbar"
          :aria-valuenow="current.progress"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label="项目累计投入进度"
        >
          <span :style="{ width: `${current.progress}%` }"></span>
        </div>
        <p class="construction-progress-note">
          已投入 {{ money(current.invested)
          }}<span v-if="current.nextStage">
            · 下一阶段还需 {{ money(current.remainingToNext) }}</span
          ><span v-else> · 已完成全部场所建设阶段</span>
        </p>
        <form
          class="construction-investment"
          @submit.prevent="invest(Number(investmentAmount))"
        >
          <p class="construction-project-funds" aria-live="polite">
            组织当前可用 <strong>{{ money(state.organization) }}</strong>
          </p>
          <label for="construction-investment-amount">分批投入组织资金</label>
          <div class="construction-quick-amounts">
            <button
              v-for="amount in data.investmentSteps"
              :key="amount"
              type="button"
              :disabled="current.complete"
              @click="investmentAmount = amount"
            >
              {{ money(amount) }}
            </button>
          </div>
          <div class="construction-input-row">
            <input
              id="construction-investment-amount"
              v-model.number="investmentAmount"
              type="number"
              min="1"
              :max="Math.min(current.remainingToMax, state.organization)"
              step="1"
              required
              inputmode="numeric"
              :disabled="current.complete || state.organization === 0"
            /><button
              type="submit"
              data-construction-action="invest"
              :disabled="current.complete || state.organization === 0"
            >
              投入项目
            </button>
          </div>
        </form>
        <button
          type="button"
          class="construction-build-next"
          data-construction-action="build-next"
          :disabled="
            current.complete || state.organization < current.remainingToNext
          "
          @click="buildNext"
        >
          {{
            current.nextStage
              ? `建设到${current.nextStage.title} · ${money(current.remainingToNext)}`
              : "本项目的建设阶段已完成"
          }}
        </button>
        <p
          v-if="
            current.nextStage && state.organization < current.remainingToNext
          "
          class="construction-shortfall"
        >
          组织资金还差
          {{
            money(current.remainingToNext - state.organization)
          }}。可以先转入资金，也可以分批投入。
        </p>
        <p
          v-if="feedbackSource === 'project' && feedback"
          class="construction-feedback"
          role="status"
        >
          {{ feedback }}
        </p>
      </div>
    </div>
    <p class="construction-boundary">{{ data.note }}</p>
    <RouterLink class="gp-text-link" to="/gameplay/community"
      >查看社区项目还需要哪些运行条件 →</RouterLink
    >
  </section>
</template>
