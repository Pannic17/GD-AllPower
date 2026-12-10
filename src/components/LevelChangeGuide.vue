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
  <details class="cal-change-guide" :data-level-change-guide="metric" open>
    <summary class="cal-change-summary">
      <span>{{ title }}如何提高或降低</span>
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="m4 6 4 4 4-4" />
      </svg>
    </summary>
    <div class="cal-change-content">
      <div class="cal-change-columns">
        <section
          v-for="direction in directions"
          :key="direction.id"
          class="cal-change-direction"
          :data-change-direction="direction.id"
          :aria-labelledby="`${metric}-${direction.id}-title`"
        >
          <h4 :id="`${metric}-${direction.id}-title`">{{ direction.title }}</h4>
          <ul class="cal-change-list">
            <li v-for="item in guide[direction.id]" :key="item.title">
              <div class="cal-change-item-heading">
                <h5>{{ item.title }}</h5>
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
  </details>
</template>
