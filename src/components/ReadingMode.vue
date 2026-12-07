<script setup lang="ts">
import { useQueryField } from "../composables/useQueryField";
const mode = useQueryField("mode", "full");
</script>
<template>
  <div class="story-read-controls" role="group" aria-label="故事线阅读方式">
    <button
      class="chip"
      :class="{ active: mode !== 'outline' }"
      :aria-pressed="mode !== 'outline'"
      @click="mode = 'full'"
    >
      连续阅读全文</button
    ><button
      class="chip"
      :class="{ active: mode === 'outline' }"
      :aria-pressed="mode === 'outline'"
      @click="mode = 'outline'"
    >
      只看剧情走向
    </button>
  </div>
</template>
