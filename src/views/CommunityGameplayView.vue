<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { RouterLink } from "vue-router";
import { assetUrl } from "../data/archive";
import ConceptImage from "../components/ConceptImage.vue";
import { useConceptGallery } from "../composables/useConceptGallery";
import {
  communityGameplay as content,
  computeCommunityPlan,
  createCommunityPlanState,
  type CommunityFoundation,
} from "../data/community-gameplay";

const { open } = useConceptGallery();
const selectedProject = ref(content.projects[0]!.id);
const project = computed(() =>
  content.projects.find((item) => item.id === selectedProject.value)!,
);
const plan = reactive(createCommunityPlanState());
const result = computed(() => computeCommunityPlan(project.value, plan));
const requirements = computed(() =>
  content.foundations.map((item) => ({
    ...item,
    id: item.id as CommunityFoundation,
    detail: project.value[item.id as CommunityFoundation],
  })),
);
function resetPlan() {
  selectedProject.value = content.projects[0]!.id;
  Object.assign(plan, createCommunityPlanState());
}
</script>

<template>
  <div class="gp-page gp-community-page">
    <header class="gp-hero">
      <img
        class="gp-hero-image"
        :src="assetUrl(content.images.hero.src)"
        :alt="content.images.hero.alt"
        width="1672"
        height="941"
        fetchpriority="high"
        decoding="async"
      />
      <div class="gp-hero-copy">
        <p class="gp-kicker">F2 / COMMUNITY BUILDING</p>
        <h1>
          <span lang="en">{{ content.english }}</span>{{ content.title }}
        </h1>
        <p>{{ content.subtitle }}</p>
        <div class="gp-inline-links">
          <RouterLink to="/gameplay/community#community-planner"
            >试着筹备一个项目 ↓</RouterLink
          >
          <RouterLink to="/gameplay/resources">F1 行动资源 →</RouterLink>
        </div>
      </div>
      <button
        class="gp-hero-expand"
        aria-label="放大概念图：第二共同体的一天"
        @click="open(content.images.hero)"
      >
        ↗
      </button>
    </header>

    <div class="gp-content">
      <nav class="gp-page-nav" aria-label="玩法介绍">
        <RouterLink to="/gameplay/resources">F1 行动资源</RouterLink
        ><RouterLink to="/gameplay/community" aria-current="page"
          >F2 社区建设</RouterLink
        ><a :href="assetUrl('ALL_POWER_Community_Gameplay.md')" download
          >下载本页文档 ↓</a
        >
      </nav>
      <section id="community-principles" class="gp-section">
        <p class="gp-kicker">A PLACE PEOPLE CAN RELY ON</p>
        <h2>建成之后，明天还要开门。</h2>
        <div class="gp-split">
          <p v-for="paragraph in content.intro" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>
        <p class="gp-design-note">{{ content.status }}</p>
        <ol class="gp-flow gp-community-loop" aria-label="社区建设循环">
          <li v-for="step in content.loop" :key="step.title">
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </li>
        </ol>
      </section>

      <section class="gp-section" aria-labelledby="community-foundations-title">
        <p class="gp-kicker">FOUR FOUNDATIONS</p>
        <h2 id="community-foundations-title">缺的那一环，决定服务的瓶颈。</h2>
        <div class="gp-grid gp-community-foundations">
          <article
            v-for="foundation in content.foundations"
            :key="foundation.id"
            class="gp-card"
          >
            <p class="gp-kicker">{{ foundation.question }}</p>
            <h3>{{ foundation.title }}</h3>
            <p>{{ foundation.text }}</p>
          </article>
        </div>
      </section>

      <section
        class="gp-section gp-split gp-community-postcard"
        aria-labelledby="community-projects-title"
      >
        <ConceptImage :art="content.images.clinic" postcard />
        <div>
          <p class="gp-kicker">PEOPLE BEFORE BUILDINGS</p>
          <h2 id="community-projects-title">
            一间诊室，需要的远不止一把钥匙。
          </h2>
          <p>
            选择项目，查看它具体需要谁、需要什么。不同项目面对不同的专业边界，共用同一套问责原则。
          </p>
          <label class="gp-project-select" for="community-project"
            >查看项目类型</label
          >
          <select
            id="community-project"
            v-model="selectedProject"
            class="gp-select"
            @change="Object.assign(plan, createCommunityPlanState())"
          >
            <option
              v-for="item in content.projects"
              :key="item.id"
              :value="item.id"
            >
              {{ item.title }}
            </option>
          </select>
          <p class="gp-kicker">{{ project.english }}</p>
          <h3>{{ project.title }}</h3>
          <p>{{ project.need }}</p>
          <p><strong>运行后看见什么：</strong>{{ project.outcome }}</p>
          <p><strong>需要留意：</strong>{{ project.risk }}</p>
        </div>
      </section>

      <section
        id="community-planner"
        class="gp-section gp-community-planner"
        aria-labelledby="community-planner-title"
      >
        <p class="gp-kicker">BUILDING PLANNER / DESIGN DEMONSTRATION</p>
        <h2 id="community-planner-title">{{ content.planner.title }}</h2>
        <p>{{ content.planner.intro }}</p>
        <div class="gp-community-planner-layout">
          <div class="gp-controls">
            <fieldset>
              <legend>{{ project.title }} · 四项运行基础</legend>
              <label
                v-for="requirement in requirements"
                :key="requirement.id"
                class="gp-check"
              >
                <input
                  v-model="plan[requirement.id]"
                  type="checkbox"
                  :aria-describedby="`community-${requirement.id}-detail`"
                />
                <span
                  ><strong>{{ requirement.title }}已落实</strong
                  ><small :id="`community-${requirement.id}-detail`">{{
                    requirement.detail
                  }}</small></span
                >
              </label>
            </fieldset>
            <fieldset>
              <legend>经费与当前阶段</legend>
              <label class="gp-check">
                <input
                  v-model="plan.funded"
                  type="checkbox"
                  aria-describedby="community-funding-detail"
                />
                <span
                  ><strong>{{ content.planner.budgetLabel }}</strong
                  ><small id="community-funding-detail">{{
                    project.funding
                  }}</small></span
                >
              </label>
              <label class="gp-check">
                <input v-model="plan.crisis" type="checkbox" />
                <span
                  ><strong>{{ content.planner.crisisLabel }}</strong
                  ><small
                    >以修复、临时服务与安置的需要重新检查条件。</small
                  ></span
                >
              </label>
            </fieldset>
            <button class="gp-button" type="button" @click="resetPlan">
              {{ content.planner.resetLabel }}
            </button>
          </div>
          <div
            class="gp-result"
            :data-plan-status="result.status"
            aria-live="polite"
            aria-atomic="true"
          >
            <p class="gp-kicker">
              {{ plan.crisis ? "RECOVERY CONDITIONS" : "READINESS CHECK" }}
            </p>
            <h3>{{ result.title }}</h3>
            <p>{{ result.summary }}</p>
            <template v-if="result.missing.length">
              <h4>还缺什么</h4>
              <ul>
                <li v-for="gap in result.missing" :key="gap.id">
                  <strong>{{ gap.title }}</strong>
                  <p>{{ gap.detail }}</p>
                </li>
              </ul>
            </template>
            <p v-else class="gp-result-complete">
              当前示例中的基础与经费均已落实。
            </p>
            <h4>接下来可以讨论</h4>
            <ul>
              <li v-for="action in result.actions" :key="action">
                {{ action }}
              </li>
            </ul>
          </div>
        </div>
        <p class="gp-design-note">{{ content.planner.boundary }}</p>
      </section>

      <section class="gp-section" aria-labelledby="community-process-title">
        <p class="gp-kicker">FROM A REQUEST TO A WORKING INSTITUTION</p>
        <h2 id="community-process-title">从第一次敲门，到有人能够接班。</h2>
        <ol class="gp-community-steps">
          <li
            v-for="(step, index) in content.steps"
            :key="step.title"
            class="gp-card"
          >
            <span class="gp-step-number" aria-hidden="true">{{
              String(index + 1).padStart(2, "0")
            }}</span>
            <div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </section>

      <section class="gp-section" aria-labelledby="community-accounts-title">
        <p class="gp-kicker">OWNERSHIP, BUDGETS & OBLIGATIONS</p>
        <h2 id="community-accounts-title">谁出钱，也要说明钱属于谁。</h2>
        <div class="gp-grid gp-community-account-grid">
          <article
            v-for="account in content.accounts"
            :key="account.title"
            class="gp-card"
          >
            <h3>{{ account.title }}</h3>
            <p>{{ account.text }}</p>
          </article>
        </div>
        <RouterLink class="gp-text-link" to="/gameplay/resources#money"
          >在F1查看个人资金与组织资金 →</RouterLink
        >
      </section>

      <section
        class="gp-section gp-split gp-community-postcard"
        aria-labelledby="community-governance-title"
      >
        <div>
          <p class="gp-kicker">A COMMUNITY CAN DISAGREE</p>
          <h2 id="community-governance-title">
            居民可以接受帮助，也可以说不。
          </h2>
          <p>
            会议的作用是让权利和分歧进入决定。提案能否被修改，账目能否查看，居民、工人和专业人员能否申诉，决定了共同体如何处理不一致。
          </p>
          <p>
            服务不以服从为交换条件。诊所维护患者选择，合作社尊重劳动者，联盟伙伴保留自己的组织；Simone的私人关系不能替代他们的授权。
          </p>
          <RouterLink class="gp-text-link" to="/rainbow-coalition"
            >了解跨社区合作与联盟边界 →</RouterLink
          >
        </div>
        <ConceptImage :art="content.images.assembly" postcard />
      </section>

      <section class="gp-section" aria-labelledby="community-operation-title">
        <p class="gp-kicker">THE WORK BETWEEN MISSIONS</p>
        <h2 id="community-operation-title">真正的建设，发生在日常运行里。</h2>
        <div class="gp-grid">
          <article
            v-for="operation in content.operations"
            :key="operation.title"
            class="gp-card"
          >
            <h3>{{ operation.title }}</h3>
            <p>{{ operation.text }}</p>
          </article>
        </div>
      </section>

      <section class="gp-section" aria-labelledby="community-choices-title">
        <p class="gp-kicker">CHOICES WITH CONSEQUENCES</p>
        <h2 id="community-choices-title">
          能解决问题的方案，也有需要回答的代价。
        </h2>
        <div class="gp-grid">
          <article
            v-for="choice in content.choices"
            :key="choice.title"
            class="gp-card"
          >
            <h3>{{ choice.title }}</h3>
            <p>{{ choice.text }}</p>
            <div class="gp-inline-links">
              <RouterLink
                v-for="id in choice.missionIds"
                :key="id"
                :to="{ path: '/missions', query: { mission: id } }"
                >{{ id }} ↗</RouterLink
              >
            </div>
          </article>
        </div>
      </section>

      <section class="gp-section" aria-labelledby="community-era-title">
        <p class="gp-kicker">WHAT SURVIVES THE CRISIS</p>
        <h2 id="community-era-title">设施会受毁，人们学会的东西仍有价值。</h2>
        <div class="gp-community-eras">
          <article v-for="era in content.eras" :key="era.id" class="gp-card">
            <p class="gp-kicker">{{ era.years }}</p>
            <h3>{{ era.title }}</h3>
            <p>{{ era.text }}</p>
          </article>
        </div>
      </section>

      <section
        class="gp-section gp-community-open-questions"
        aria-labelledby="community-open-title"
      >
        <p class="gp-kicker">TO BE TESTED IN PLAY</p>
        <h2 id="community-open-title">先验证能否运转，再决定具体参数。</h2>
        <p>
          以上为当前玩法结构的补全。下列内容仍需通过原型和关卡验证，页面示例不代表已经定稿的数值：
        </p>
        <ul>
          <li v-for="question in content.openQuestions" :key="question">
            {{ question }}
          </li>
        </ul>
      </section>
    </div>

    <footer class="gp-community-closing">
      <img
        :src="assetUrl(content.images.legacy.src)"
        :alt="content.images.legacy.alt"
        loading="lazy"
        width="1672"
        height="941"
      />
      <div>
        <p class="gp-kicker">AFTER THE PARTY, LIFE GOES ON</p>
        <h2>组织有它的终点，生活还要继续。</h2>
        <p>社区遗产由仍在工作的人、留下的资产与继续履行的合作共同组成。</p>
        <div class="gp-inline-links">
          <RouterLink to="/gameplay/resources">F1 行动资源</RouterLink
          ><RouterLink to="/parties">党派发展与权力更迭</RouterLink
          ><RouterLink to="/endings">终章与结尾</RouterLink>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.gp-community-planner-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(20px, 4vw, 48px);
  align-items: start;
}
.gp-project-select {
  display: block;
  margin: 20px 0 8px;
  font-weight: 700;
}
.gp-select {
  width: 100%;
  margin-bottom: 24px;
}
.gp-check {
  display: flex;
  align-items: start;
  gap: 12px;
  padding: 14px 0;
  cursor: pointer;
}
.gp-check input {
  flex: none;
  margin-top: 6px;
  accent-color: var(--accent);
}
.gp-check small {
  display: block;
  margin-top: 6px;
  color: var(--muted);
  line-height: 1.8;
}
.gp-controls fieldset {
  margin: 0 0 22px;
  padding: 16px 20px;
  border: 1px solid var(--border);
  min-width: 0;
}
.gp-controls legend {
  padding: 0 8px;
  font-weight: 700;
}
.gp-result li + li {
  margin-top: 12px;
}
.gp-result li p {
  margin: 5px 0;
}
.gp-community-steps {
  display: grid;
  gap: 12px;
  padding: 0;
  list-style: none;
}
.gp-community-steps > li {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 16px;
}
.gp-step-number {
  color: var(--accent);
  font-size: 20px;
  font-weight: 800;
  line-height: 1.8;
}
.gp-community-steps h3 {
  margin-top: 0;
}
.gp-community-eras {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}
.gp-community-closing {
  position: relative;
  isolation: isolate;
  min-height: 540px;
  display: flex;
  align-items: end;
  overflow: hidden;
}
.gp-community-closing > img {
  position: absolute;
  z-index: -2;
  width: 100%;
  height: 100%;
  inset: 0;
  object-fit: cover;
}
.gp-community-closing::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(90deg, rgba(44, 44, 44, 0.88), rgba(44, 44, 44, 0.28)),
    linear-gradient(0deg, #2c2c2c, transparent 80%);
}
.gp-community-closing > div {
  max-width: 840px;
  padding: clamp(28px, 6vw, 80px);
}
.gp-community-closing h2 {
  font-size: clamp(28px, 4.5vw, 54px);
}
.gp-community-postcard :deep(.concept-figure) {
  min-width: 0;
}
.gp-community-postcard :deep(.concept-image) {
  aspect-ratio: 4 / 3;
}
.gp-community-postcard :deep(.concept-image img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
@media (max-width: 760px) {
  .gp-community-planner-layout,
  .gp-community-eras {
    grid-template-columns: 1fr;
  }
  .gp-community-closing {
    min-height: 470px;
  }
}
@media print {
  .gp-community-closing {
    min-height: auto;
    background: white;
    color: black;
  }
  .gp-community-closing > img,
  .gp-community-closing::before {
    display: none;
  }
  .gp-community-closing > div {
    padding: 16px;
  }
}
</style>
