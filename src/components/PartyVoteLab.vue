<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { RouterLink } from "vue-router";
import { characterById } from "../data/archive";
import {
  municipalInputs,
  partyVotes,
  simulateCityElection,
  simulatePartyVote,
  type CityInputKey,
  type CityInputs,
  type PartyVoteChoice,
} from "../data/party-votes";
import CharacterPortrait from "./CharacterPortrait.vue";
import EntityLinks from "./EntityLinks.vue";

const mode = ref<"party" | "city">("party");
const defaultPartyChoice = partyVotes.party.defaultChoice as PartyVoteChoice;
const choice = ref<PartyVoteChoice>(defaultPartyChoice);
const inputs = reactive<CityInputs>({ ...municipalInputs });
const partyResult = computed(() => simulatePartyVote(choice.value));
const cityResult = computed(() => simulateCityElection(inputs));
const cityOutcome = computed(() =>
  cityResult.value.shares.hasVotes
    ? partyVotes.municipal.outcomes[cityResult.value.shares.outcome]
    : partyVotes.municipal.emptyVotes,
);
const partyRows = [
  { id: "trey" as const, label: "Trey Maxwell", characterId: "C01" },
  { id: "robert" as const, label: "Robert Shaw", characterId: "C02" },
  { id: "abstain" as const, label: "弃权", characterId: "" },
];
function changeInput(id: string, event: Event) {
  if (id in municipalInputs)
    inputs[id as CityInputKey] = Number(
      (event.target as HTMLInputElement).value,
    );
}
function applyPreset(preset: CityInputs) {
  Object.assign(inputs, preset);
}
</script>

<template>
  <section id="party-votes" class="party-lab-module party-vote-lab">
    <header class="party-lab-heading">
      <p class="place-kicker">03 / VOICES, VOTES & POLITICAL LIMITS</p>
      <h3>{{ partyVotes.title }}</h3>
      <p class="party-vote-note">{{ partyVotes.note }}</p>
    </header>
    <div class="party-vote-modes" role="group" aria-label="选择投票沙盘">
      <button
        type="button"
        :aria-pressed="mode === 'party'"
        aria-controls="party-vote-panel"
        @click="mode = 'party'"
      >
        党内路线投票 <small>M47</small>
      </button>
      <button
        type="button"
        :aria-pressed="mode === 'city'"
        aria-controls="party-vote-panel"
        @click="mode = 'city'"
      >
        条件式市政选举 <small>R4</small>
      </button>
    </div>
    <div id="party-vote-panel">
      <div v-if="mode === 'party'" class="party-vote-congress">
        <div class="party-vote-choice-panel">
          <p class="place-kicker">
            CENTRAL & LOCAL DELEGATES / NARRATIVE MODEL
          </p>
          <h4>{{ partyVotes.party.title }}</h4>
          <p>{{ partyVotes.party.intro }}</p>
          <fieldset class="party-vote-choices">
            <legend>Simone在大会上支持哪一种意见？</legend>
            <label v-for="option in partyVotes.party.options" :key="option.id"
              ><input
                v-model="choice"
                type="radio"
                name="party-line-vote"
                :value="option.id"
              /><span>{{ option.label }}</span></label
            >
          </fieldset>
          <button
            type="button"
            class="party-vote-reset"
            @click="choice = defaultPartyChoice"
          >
            重置党内选择
          </button>
        </div>
        <div class="party-vote-result-panel">
          <p class="party-vote-chart-label">
            代表大会投票结果 <span>份额示意 · 合计100%</span>
          </p>
          <div
            v-for="row in partyRows"
            :key="row.id"
            class="party-vote-congress-row"
            :class="`vote-${row.id}`"
          >
            <div class="party-vote-row-heading">
              <div class="party-vote-person">
                <CharacterPortrait
                  v-if="row.characterId"
                  :id="row.characterId"
                /><span
                  >{{ row.label
                  }}<small v-if="row.characterId">{{
                    characterById(row.characterId)?.role
                  }}</small></span
                >
              </div>
              <strong>{{ partyResult.votes[row.id] }}%</strong>
            </div>
            <div
              class="party-vote-bar"
              role="meter"
              :aria-label="`${row.label}的示意票额`"
              :aria-valuenow="partyResult.votes[row.id]"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <span :style="{ width: `${partyResult.votes[row.id]}%` }"></span>
            </div>
          </div>
          <div
            class="party-vote-outcome"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            <h4>{{ partyVotes.party.fixedResult }}</h4>
            <p>{{ partyResult.consequence }}</p>
          </div>
          <p class="party-vote-fixed-note">{{ partyVotes.party.boundary }}</p>
          <EntityLinks :ids="['M47']" kind="mission" />
        </div>
      </div>
      <div v-else class="party-vote-city">
        <div class="party-vote-city-intro">
          <h4>{{ partyVotes.municipal.title }}</h4>
          <p>{{ partyVotes.municipal.intro }}</p>
          <p class="party-vote-route-boundary">
            {{ partyVotes.municipal.boundary }}
          </p>
        </div>
        <div
          class="party-vote-presets"
          role="group"
          aria-label="选择市政选举示意情景"
        >
          <button
            v-for="preset in partyVotes.municipal.presets"
            :key="preset.id"
            type="button"
            @click="applyPreset(preset.inputs)"
          >
            {{ preset.label }}</button><button
            type="button"
            class="party-vote-reset"
            @click="applyPreset(municipalInputs)"
          >
            重置选举条件
          </button>
        </div>
        <div class="party-vote-city-layout">
          <fieldset class="party-vote-sliders">
            <legend>调整教学条件 <small>示意强度0—100</small></legend>
            <div
              v-for="control in partyVotes.municipal.controls"
              :key="control.id"
              class="party-vote-slider"
            >
              <label :for="`city-vote-${control.id}`"
                >{{ control.label
                }}<output :for="`city-vote-${control.id}`"
                  >{{ inputs[control.id as CityInputKey] }}/100</output
                ></label
              ><input
                :id="`city-vote-${control.id}`"
                type="range"
                min="0"
                max="100"
                step="1"
                :value="inputs[control.id as CityInputKey]"
                :aria-describedby="`city-vote-${control.id}-help`"
                @input="changeInput(control.id, $event)"
              />
              <p :id="`city-vote-${control.id}-help`">
                {{ control.description }}
              </p>
            </div>
          </fieldset>
          <div class="party-vote-city-result">
            <dl class="party-vote-key-results">
              <div>
                <dt>假设支持率</dt>
                <dd>{{ cityResult.support.toFixed(1) }}<small>%</small></dd>
              </div>
              <div>
                <dt>加权参与率</dt>
                <dd>{{ cityResult.turnout.toFixed(1) }}<small>%</small></dd>
              </div>
              <div>
                <dt>UPF模拟得票率</dt>
                <dd>
                  {{ cityResult.shares.display.upf.toFixed(1) }}<small>%</small>
                </dd>
              </div>
            </dl>
            <div
              class="party-vote-city-shares"
              role="img"
              :aria-label="`模拟票额：联合人民阵线${cityResult.shares.display.upf}%，原有地方政治阵营${cityResult.shares.display.other}%`"
            >
              <span
                class="vote-share-upf"
                :style="{ width: `${cityResult.shares.upf}%` }"
              ></span
              ><span
                class="vote-share-other"
                :style="{ width: `${cityResult.shares.other}%` }"
              ></span
              ><i aria-hidden="true"></i>
            </div>
            <div class="party-vote-share-legend">
              <span
                >联合人民阵线
                <strong
                  >{{ cityResult.shares.display.upf.toFixed(1) }}%</strong
                ></span
              ><span
                >原有地方政治阵营
                <strong
                  >{{ cityResult.shares.display.other.toFixed(1) }}%</strong
                ></span
              >
            </div>
            <div
              class="party-vote-outcome"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              <h4>{{ cityOutcome.title }}</h4>
              <p>{{ cityOutcome.text }}</p>
              <p
                v-if="cityResult.shares.roundedTie"
                class="party-vote-precision"
              >
                {{ partyVotes.municipal.precisionNote }}
              </p>
            </div>
          </div>
        </div>
        <details class="party-vote-method">
          <summary>查看假设群体与计算方式</summary>
          <p>{{ partyVotes.municipal.method }}</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>假设群体</th>
                  <th>相对权重</th>
                  <th>对UPF支持率</th>
                  <th>本组参与率</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="group in cityResult.groups" :key="group.id">
                  <th>{{ group.label }}</th>
                  <td>{{ group.weight }}%</td>
                  <td>{{ group.support.toFixed(1) }}%</td>
                  <td>{{ group.turnout.toFixed(1) }}%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </details>
        <aside class="party-vote-aftermath">
          <strong>票箱之后，故事仍未结束。</strong>
          <p>{{ partyVotes.municipal.aftermath }}</p>
          <RouterLink to="/routes/r4" class="place-text-link"
            >阅读Route IV的完整危机 →</RouterLink
          >
          <div><EntityLinks :ids="['B11', 'B12', 'M60']" kind="mission" /></div>
        </aside>
      </div>
    </div>
  </section>
</template>
