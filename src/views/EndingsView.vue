<script setup lang="ts">
import { archive } from "../data/archive";
import SectionHeading from "../components/SectionHeading.vue";
import RouteCards from "../components/RouteCards.vue";
import MissionCard from "../components/MissionCard.vue";
</script>
<template>
  <SectionHeading
    eyebrow="THE LAST REVOLUTION / 终章与尾声"
    title="革命能走多远"
    english="Five Revolutionary Peaks"
    number="06"
    intro="M59分流至五条路线之一，再回到M60。革命高点可变，统一组织覆灭固定。"
  /><RouteCards />
  <div class="note">
    触发条件围绕群众基础、经济自主、联盟凝聚、制度通路与干预烈度展开，尚未设定数值阈值。五条路线互斥。
  </div>
  <h2 class="section-head">组织之后的八个候选尾声</h2>
  <p>
    E01固定。E02—E05为法律处境；E06—E07为社会身份，可按条件组合。E08返回革命之后的城市；Simone在所有路线存活。
  </p>
  <MissionCard
    v-for="task in archive.missions.filter((m) => m.type === 'epilogue')"
    :key="task.id"
    :mission="task"
  />
</template>
