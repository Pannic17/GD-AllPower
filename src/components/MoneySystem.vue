<script setup lang="ts">
import { computed, ref } from "vue";
import { assetUrl } from "../data/archive";
import { resourceGameplay } from "../data/resource-gameplay";
import {
  MONEY_DEMO,
  createMoneyDemoState,
  earnPersonalIncome,
  transferToOrganization,
  readStoryFunding,
} from "../data/money-system";

const data = resourceGameplay.moneySystem;
const balances = ref(createMoneyDemoState());
const transferAmount = ref<number | string>(300);
const feedback = ref("先赚取收入，再选择想转入组织的金额。");
const funding = computed(() =>
  readStoryFunding(balances.value, MONEY_DEMO.target),
);
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const money = (amount: number) => currency.format(amount);

function earn() {
  const result = earnPersonalIncome(balances.value, MONEY_DEMO.income);
  balances.value = result.state;
  feedback.value = result.message;
}
function transfer() {
  const result = transferToOrganization(
    balances.value,
    Number(transferAmount.value),
  );
  balances.value = result.state;
  feedback.value = result.message;
}
function reset() {
  balances.value = createMoneyDemoState();
  transferAmount.value = 300;
  feedback.value = "示例已重置。赚取的收入仍会先进入个人资金。";
}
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

    <section class="money-story" aria-labelledby="money-story-title">
      <div class="money-story-copy">
        <p class="gp-kicker">STORY FUNDRAISING</p>
        <h3 id="money-story-title">{{ data.storyFunding.title }}</h3>
        <p>{{ data.storyFunding.text }}</p>
        <p class="money-story-boundary">{{ data.storyFunding.boundary }}</p>
      </div>
      <div class="money-demo" aria-labelledby="money-demo-title">
        <header>
          <h4 id="money-demo-title">试着分配一笔收入</h4>
          <p class="money-demo-note">
            以下金额仅作网页阅读示例，不对应正式任务的价格或筹款门槛。
          </p>
        </header>
        <dl class="money-balances" aria-live="polite">
          <div data-money-balance="personal" :data-value="balances.personal">
            <dt>个人资金</dt>
            <dd>{{ money(balances.personal) }}</dd>
          </div>
          <div
            data-money-balance="organization"
            :data-value="balances.organization"
          >
            <dt>组织资金</dt>
            <dd>{{ money(balances.organization) }}</dd>
          </div>
        </dl>
        <button
          class="money-secondary"
          type="button"
          data-money-action="earn"
          @click="earn"
        >
          赚取示例收入 +{{ money(MONEY_DEMO.income) }}
        </button>
        <form class="money-transfer" @submit.prevent="transfer">
          <label for="money-transfer-amount">从个人资金转入组织资金</label>
          <div>
            <input
              id="money-transfer-amount"
              v-model.number="transferAmount"
              type="number"
              min="1"
              :max="balances.personal"
              step="1"
              required
              inputmode="numeric"
            />
            <button
              type="submit"
              :disabled="balances.personal === 0"
              data-money-action="transfer"
            >
              转入组织资金
            </button>
          </div>
        </form>
        <p class="money-feedback" role="status">{{ feedback }}</p>
        <div
          class="money-funding-status"
          :data-funding-ready="funding.ready"
          aria-live="polite"
        >
          <div class="money-funding-heading">
            <strong>{{
              funding.ready ? "已满足示例资金条件" : "示例筹资尚未完成"
            }}</strong>
            <span>目标 {{ money(funding.target) }}</span>
          </div>
          <progress
            :value="Math.min(funding.available, funding.target)"
            :max="funding.target"
            aria-label="组织筹资示例进度"
          ></progress>
          <p v-if="!funding.ready">
            组织资金还差
            {{ money(funding.shortfall) }}。个人余额本身不算作已完成组织筹款。
          </p>
          <p v-else>
            组织资金已达到这个示例的筹资目标。正式剧情还会检查对应节点的其他任务要求。
          </p>
        </div>
        <button
          class="money-reset"
          type="button"
          data-money-action="reset"
          @click="reset"
        >
          重置示例
        </button>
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
