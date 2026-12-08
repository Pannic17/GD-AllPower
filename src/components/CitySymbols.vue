<script setup lang="ts">
import { city } from "../data/city";
import { assetUrl } from "../data/archive";
</script>
<template>
  <section id="civic-symbols" class="civic-symbols" aria-label="市旗与州旗">
    <div class="civic-flag-grid">
      <figure
        v-for="flag in city.symbols.flags"
        :key="flag.id"
        class="civic-flag"
      >
        <img
          :src="assetUrl(flag.src)"
          :alt="flag.name"
          width="900"
          height="600"
          loading="lazy"
          decoding="async"
        />
        <figcaption>{{ flag.name }}</figcaption>
      </figure>
    </div>
  </section>
</template>
