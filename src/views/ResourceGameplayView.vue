<script setup lang="ts">
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import { assetUrl } from "../data/archive";
import ActionResourceLevels from "../components/ActionResourceLevels.vue";
import { resourceGameplay as data } from "../data/resource-gameplay";

const resourceId = ref(data.resources[0]!.id);
const selectedResource = computed(() =>
  data.resources.find((item) => item.id === resourceId.value)!,
);
const loopId = ref(data.loops[0]!.id);
const selectedLoop = computed(() =>
  data.loops.find((item) => item.id === loopId.value)!,
);
</script>

<template>
  <div class="gp-page gp-resources-page">
    <header class="gp-hero">
      <img
        class="gp-hero-image"
        :src="assetUrl(data.hero.src)"
        :alt="data.hero.alt"
        width="1672"
        height="941"
        fetchpriority="high"
      />
      <div class="gp-hero-copy">
        <p class="gp-kicker">F1 / RESOURCES & CONSEQUENCES</p>
        <h1>
          <span lang="en">{{ data.english }}</span>{{ data.title }}
        </h1>
        <p>{{ data.intro }}</p>
        <div class="gp-inline-links">
          <RouterLink to="/gameplay/resources#core-action-levels"
            >通缉、监视与声望 ↓</RouterLink
          ><RouterLink to="/gameplay/resources#resources"
            >认识十类系统 ↓</RouterLink
          ><RouterLink to="/gameplay/community">走进社区建设 ↗</RouterLink>
        </div>
      </div>
    </header>
    <div class="gp-content">
      <nav class="gp-page-nav" aria-label="玩法介绍">
        <RouterLink to="/gameplay/resources" aria-current="page"
          >F1 行动资源</RouterLink
        ><RouterLink to="/gameplay/community">F2 社区建设</RouterLink
        ><a :href="assetUrl('ALL_POWER_Gameplay_Resources.md')" download
          >下载本页文档 ↓</a
        >
      </nav>
      <ActionResourceLevels />
      <p class="gp-status">{{ data.status }}</p>

      <section id="resources" class="gp-section">
        <p class="gp-kicker">TEN SYSTEMS / ONE CITY</p>
        <h2>你得到的力量，<br />总有它的边界。</h2>
        <p class="gp-lead">
          点击一项资源，查看它记录什么、怎样影响行动，以及它无法替你完成的事情。
        </p>
        <div class="gp-resource-layout">
          <div
            class="gp-resource-picker"
            role="group"
            aria-label="选择资源机制"
          >
            <button
              v-for="resource in data.resources"
              :key="resource.id"
              type="button"
              :aria-pressed="resourceId === resource.id"
              aria-controls="resource-dossier"
              @click="resourceId = resource.id"
            >
              <small>{{ resource.english }}</small><strong>{{
                resource.title
              }}</strong>
            </button>
          </div>
          <article
            id="resource-dossier"
            class="gp-resource-dossier"
            aria-live="polite"
            aria-atomic="true"
          >
            <p class="gp-kicker">{{ selectedResource.english }}</p>
            <h3>{{ selectedResource.title }}</h3>
            <p class="gp-resource-premise">{{ selectedResource.summary }}</p>
            <dl>
              <dt>记录什么</dt>
              <dd>{{ selectedResource.records }}</dd>
              <dt>玩家怎样参与</dt>
              <dd>{{ selectedResource.choices }}</dd>
              <dt>它的边界</dt>
              <dd>{{ selectedResource.boundary }}</dd>
            </dl>
            <div class="gp-example">
              <small>放回故事里</small>
              <p>{{ selectedResource.example }}</p>
              <RouterLink
                :to="{
                  path: '/missions',
                  query: { mission: selectedResource.missionId },
                }"
                >阅读 {{ selectedResource.missionId }} 任务 →</RouterLink
              >
            </div>
          </article>
        </div>
      </section>

      <section id="money" class="gp-section">
        <div class="gp-split">
          <div>
            <p class="gp-kicker">ONE CURRENCY / THREE RESPONSIBILITIES</p>
            <h2>钱从哪里来，<br />也属于这笔账。</h2>
            <p class="gp-lead">
              余额之外，记录谁有权决定用途。捐赠、借款和批准支出，会留下不同的责任。
            </p>
          </div>
          <figure class="gp-image">
            <img
              :src="assetUrl('storylines/justice/handover-ledger.webp')"
              alt="原创虚构概念图：组织交接中的账目、记录与责任。"
              width="1672"
              height="941"
              loading="lazy"
            />
            <figcaption>账目连接资源，也连接公共责任。</figcaption>
          </figure>
        </div>
        <div class="gp-grid gp-account-grid">
          <article
            v-for="account in data.accounts"
            :key="account.title"
            class="gp-card"
          >
            <p class="gp-kicker">{{ account.owner }}</p>
            <h3>{{ account.title }}</h3>
            <p>{{ account.income }}</p>
            <p>{{ account.spending }}</p>
            <strong class="gp-boundary">{{ account.limit }}</strong>
          </article>
        </div>
      </section>

      <section id="loops" class="gp-section">
        <p class="gp-kicker">THE CITY RESPONDS</p>
        <h2>同一笔投入，<br />可能进入不同循环。</h2>
        <div class="gp-preset-buttons" role="group" aria-label="选择资源循环">
          <button
            v-for="loop in data.loops"
            :key="loop.id"
            :aria-pressed="loopId === loop.id"
            aria-controls="resource-loop"
            type="button"
            @click="loopId = loop.id"
          >
            {{ loop.title }}
          </button>
        </div>
        <div id="resource-loop" class="gp-loop" aria-live="polite">
          <ol>
            <li v-for="(step, index) in selectedLoop.steps" :key="step">
              <small>{{ String(index + 1).padStart(2, "0") }}</small><strong>{{
                step
              }}</strong
              ><span aria-hidden="true">→</span>
            </li>
          </ol>
          <p>{{ selectedLoop.text }}</p>
        </div>
      </section>

      <section id="time" class="gp-section">
        <p class="gp-kicker">PLAY / PREPARE / CONTINUE</p>
        <h2>城市会向前走。<br />账单需要先说明。</h2>
        <div class="gp-grid">
          <article
            v-for="period in data.time"
            :key="period.title"
            class="gp-card"
          >
            <h3>{{ period.title }}</h3>
            <p>{{ period.text }}</p>
          </article>
        </div>
        <aside class="gp-callout">
          <h3>个人变强，公共生活也要分别衡量。</h3>
          <p>{{ data.ending }}</p>
          <RouterLink to="/endings">查看终章与结尾 →</RouterLink>
        </aside>
      </section>
      <footer class="gp-closing">
        <p class="gp-kicker">FROM RESOURCES TO EVERYDAY LIFE</p>
        <h2>让下一天，<br />仍然有人开门。</h2>
        <p>把钱、关系与承诺放进同一个项目，下一步才是建设真正开始的地方。</p>
        <div class="gp-inline-links">
          <RouterLink to="/gameplay/community">F2 社区建设 →</RouterLink
          ><a :href="assetUrl('ALL_POWER_Gameplay_Systems_V1.md')" download
            >完整机制讨论稿 ↓</a
          >
        </div>
      </footer>
    </div>
  </div>
</template>
