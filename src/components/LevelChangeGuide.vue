<script setup lang="ts">
import type { LevelChangeGuideData } from "../data/core-action-levels";

defineProps<{
  metric: "surveillance" | "reputation";
  title: string;
  guide: LevelChangeGuideData;
}>();

const directions = [
  { id: "increase", title: "如何提高" },
  { id: "decrease", title: "如何降低" },
] as const;
</script>

<template>
  <section
    class="cal-change-guide"
    :data-level-change-guide="metric"
    :aria-labelledby="`${metric}-change-title`"
  >
    <h4 class="cal-change-title" :id="`${metric}-change-title`">
      {{ title }}如何提高或降低
    </h4>
    <div class="cal-change-content">
      <div class="cal-change-columns">
        <section
          v-for="direction in directions"
          :key="direction.id"
          class="cal-change-direction"
          :data-change-direction="direction.id"
          :aria-labelledby="`${metric}-${direction.id}-title`"
        >
          <h5 :id="`${metric}-${direction.id}-title`">{{ direction.title }}</h5>
          <ul class="cal-change-list">
            <li v-for="item in guide[direction.id]" :key="item.title">
              <div class="cal-change-item-heading">
                <h6>{{ item.title }}</h6>
                <span class="cal-change-source">{{ item.source }}</span>
              </div>
              <p>{{ item.description }}</p>
            </li>
          </ul>
        </section>
      </div>
      <p class="cal-change-timing">
        <strong>变化何时生效</strong>{{ guide.timing }}
      </p>
      <p class="cal-change-boundary">{{ guide.boundary }}</p>
    </div>
  </section>
</template>
