<script setup lang="ts">
import { city } from "../data/city";
import { assetUrl } from "../data/archive";
</script>
<template>
  <section
    id="civic-symbols"
    class="civic-symbols"
    aria-label="城市年代与市旗、州旗"
  >
    <span class="place-stamp" lang="en">NEW CARTHAGE<br />1963 — 1972</span>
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
  </section>
</template>
