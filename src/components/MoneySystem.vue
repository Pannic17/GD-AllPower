<script setup lang="ts">
import { assetUrl } from "../data/archive";
import { resourceGameplay } from "../data/resource-gameplay";
import ConstructionSandbox from "./ConstructionSandbox.vue";

const data = resourceGameplay.moneySystem;
</script>

<template>
  <section
    id="money"
    class="gp-section money-system"
    aria-labelledby="money-title"
  >
    <header class="money-hero">
      <div>
        <p class="gp-kicker">PART II / {{ data.english }}</p>
        <h2 id="money-title">{{ data.title }}</h2>
        <p class="money-lead">{{ data.intro }}</p>
      </div>
      <figure class="gp-image money-art">
        <img
          :src="assetUrl('storylines/justice/handover-ledger.webp')"
          alt="原创虚构概念图：组织交接中的账目、记录与责任。"
          width="1672"
          height="941"
          loading="lazy"
        />
        <figcaption>
          收入先进入个人资金，转入之后承担共同生活的支出。
        </figcaption>
      </figure>
    </header>

    <ol class="money-flow" aria-label="资金流向">
      <li v-for="(step, index) in data.flow" :key="step.title">
        <h3>{{ step.title }}</h3>
        <p>{{ step.text }}</p>
        <span v-if="index < data.flow.length - 1" aria-hidden="true">→</span>
      </li>
    </ol>

    <div class="money-accounts">
      <article
        v-for="account in data.accounts"
        :key="account.id"
        class="money-account"
        :data-money-account="account.id"
      >
        <p class="gp-kicker">
          {{
            account.id === "personal" ? "PERSONAL FUNDS" : "ORGANIZATION FUNDS"
          }}
        </p>
        <h3>{{ account.title }}</h3>
        <p class="money-account-summary">{{ account.summary }}</p>
        <p>{{ account.income }}</p>
        <ul>
          <li v-for="use in account.uses" :key="use">{{ use }}</li>
        </ul>
        <p class="money-account-boundary">{{ account.boundary }}</p>
      </article>
    </div>

    <ConstructionSandbox />

    <section
      class="money-story money-story-summary"
      aria-labelledby="money-story-title"
    >
      <div class="money-story-copy">
        <p class="gp-kicker">STORY FUNDRAISING</p>
        <h3 id="money-story-title">{{ data.storyFunding.title }}</h3>
        <p>{{ data.storyFunding.text }}</p>
        <p class="money-story-boundary">{{ data.storyFunding.boundary }}</p>
      </div>
    </section>

    <div class="money-rules">
      <article v-for="rule in data.rules" :key="rule.title">
        <h4>{{ rule.title }}</h4>
        <p>{{ rule.text }}</p>
      </article>
    </div>
    <p class="money-closing">{{ data.closing }}</p>
  </section>
</template>
