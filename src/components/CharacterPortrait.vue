<script setup lang="ts">
import { computed } from "vue";
import { profileById } from "../data/people";
import { assetUrl } from "../data/archive";
const props = defineProps<{
  id: string;
  priority?: boolean;
  caption?: boolean;
}>();
const profile = computed(() => profileById(props.id)!);
</script>
<template>
  <figure class="character-portrait">
    <img
      :src="assetUrl(profile.portrait.src)"
      :alt="profile.portrait.alt"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : 'auto'"
      decoding="async"
      width="768"
      height="1024"
    />
    <figcaption v-if="caption">{{ profile.portrait.caption }}</figcaption>
  </figure>
</template>
