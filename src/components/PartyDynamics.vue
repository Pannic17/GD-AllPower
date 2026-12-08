<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import { assetUrl } from "../data/archive";
import { partyDynamics } from "../data/party-dynamics";
import { useQueryField } from "../composables/useQueryField";
import PartyDevelopmentChart from "./PartyDevelopmentChart.vue";
import PartyPowerLab from "./PartyPowerLab.vue";
import PartyVoteLab from "./PartyVoteLab.vue";
import PartyCollapseLab from "./PartyCollapseLab.vue";
const tabs = [
  { id: "development", label: "发展曲线", number: "01" },
  { id: "power", label: "权力关系", number: "02" },
  { id: "votes", label: "投票试验", number: "03" },
  { id: "collapse", label: "终章对照", number: "04" },
];
const field = useQueryField("lab", "development");
const active = computed(() =>
  tabs.some((tab) => tab.id === field.value) ? field.value : "development",
);
const tablist = ref<HTMLElement>();
async function navigate(event: KeyboardEvent, index: number) {
  let target = index;
  if (event.key === "ArrowRight") target = (index + 1) % tabs.length;
  else if (event.key === "ArrowLeft")
    target = (index + tabs.length - 1) % tabs.length;
  else if (event.key === "Home") target = 0;
  else if (event.key === "End") target = tabs.length - 1;
  else return;
  event.preventDefault();
  field.value = tabs[target]!.id;
  await nextTick();
  tablist.value?.querySelectorAll<HTMLButtonElement>("button")[target]?.focus();
}
</script>
<template>
  <section id="party-dynamics" class="party-section party-dynamics">
    <header class="party-section-heading">
      <p class="place-kicker">AN INTERACTIVE POLITICAL STORY / PLP</p>
      <h2>{{ partyDynamics.title }}</h2>
      <p>{{ partyDynamics.introduction }}</p>
    </header>
    <p class="party-dynamics-boundary">{{ partyDynamics.boundary }}</p>
    <div
      ref="tablist"
      class="party-lab-tabs"
      role="tablist"
      aria-label="党派互动推演"
    >
      <button
        v-for="(tab, index) in tabs"
        :id="`party-lab-tab-${tab.id}`"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="active === tab.id"
        :aria-controls="`party-lab-panel-${tab.id}`"
        :tabindex="active === tab.id ? 0 : -1"
        @click="field = tab.id"
        @keydown="navigate($event, index)"
      >
        <span>{{ tab.number }}</span>{{ tab.label }}
      </button>
    </div>
    <div
      v-show="active === 'development'"
      id="party-lab-panel-development"
      role="tabpanel"
      tabindex="0"
      aria-labelledby="party-lab-tab-development"
    >
      <PartyDevelopmentChart />
    </div>
    <div
      v-show="active === 'power'"
      id="party-lab-panel-power"
      role="tabpanel"
      tabindex="0"
      aria-labelledby="party-lab-tab-power"
    >
      <PartyPowerLab />
    </div>
    <div
      v-show="active === 'votes'"
      id="party-lab-panel-votes"
      role="tabpanel"
      tabindex="0"
      aria-labelledby="party-lab-tab-votes"
    >
      <PartyVoteLab />
    </div>
    <div
      v-show="active === 'collapse'"
      id="party-lab-panel-collapse"
      role="tabpanel"
      tabindex="0"
      aria-labelledby="party-lab-tab-collapse"
    >
      <PartyCollapseLab />
    </div>
    <footer class="party-dynamics-footer">
      <span>实验改变的是阅读视角，正式任务与固定命运以剧情文档为准。</span
      ><a :href="assetUrl('ALL_POWER_Party_Interaction_Lab.md')" download
        >下载互动推演说明 ↧</a
      >
    </footer>
  </section>
</template>
