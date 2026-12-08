<script setup lang="ts">
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import { collapseRoutes } from "../data/party-dynamics";
import EntityLinks from "./EntityLinks.vue";
const selected = ref("R3");
const current = computed(() =>
  collapseRoutes.find((item) => item.id === selected.value)!,
);
</script>
<template>
  <section id="party-collapse" class="party-lab-module party-collapse">
    <header class="party-lab-heading">
      <div>
        <p class="place-kicker">
          04 / DIFFERENT HEIGHTS, ONE ORGANIZATIONAL END
        </p>
        <h3>革命走得多远，和党能否延续，是两个问题。</h3>
        <p>点选一条路线，看它如何抵达自己的高点，又怎样回到M60。</p>
      </div>
    </header>
    <div
      class="party-collapse-choices"
      role="group"
      aria-label="预览互斥终章路线"
    >
      <button
        v-for="entry in collapseRoutes"
        :key="entry.id"
        type="button"
        :aria-pressed="selected === entry.id"
        @click="selected = entry.id"
      >
        <span>{{ entry.id }}</span><strong>{{ entry.route.title }}</strong
        ><small>{{ entry.route.peak }}</small>
      </button>
    </div>
    <p class="party-lab-note">
      五条路线互斥。这里允许对照预览，不以分数、通缉或监视数值替剧情解锁路线，也不代表一个玩家连续经历全部终章。
    </p>
    <div class="party-collapse-detail" aria-live="polite" aria-atomic="true">
      <ol class="party-collapse-flow">
        <li>
          <span>01 / 积累与议程</span>
          <h4>{{ current.focus }}</h4>
          <p>{{ current.foundation }}</p>
        </li>
        <li>
          <span>02 / 高点与瓦解</span>
          <h4>{{ current.route.peak }}</h4>
          <p>{{ current.fracture }}</p>
        </li>
        <li class="party-collapse-fixed">
          <span>03 / M60 · 固定结果</span>
          <h4>统一PLP覆灭</h4>
          <p>领导体系与统一组织结束，没有继任的统一中央。</p>
        </li>
      </ol>
      <div class="party-collapse-legacy">
        <div>
          <p class="place-kicker">WHAT MAY SURVIVE</p>
          <h4>社会遗产仍有差别</h4>
          <p>{{ current.legacy }}</p>
        </div>
        <aside>
          <strong>人物的固定归宿</strong>
          <p>
            Robert在M60之后于E01赴好莱坞；Simone所有正式路线存活，法律处境与后续社会身份另行结算。
          </p>
        </aside>
      </div>
      <div class="party-collapse-links">
        <RouterLink
          :to="`/routes/${selected.toLowerCase()}`"
          class="place-text-link"
          >阅读{{ current.route.title }}完整剧情 ↗</RouterLink
        ><EntityLinks :ids="current.route.missionIds" kind="mission" />
      </div>
    </div>
  </section>
</template>
