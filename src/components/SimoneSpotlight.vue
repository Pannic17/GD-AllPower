<script setup lang="ts">
import { RouterLink } from "vue-router";
import { simone, simoneArt } from "../data/simone";
import { assetUrl } from "../data/archive";
import { characterPath, characterRelationsPath } from "../data/people";
import { useConceptGallery } from "../composables/useConceptGallery";
defineProps<{ detail?: boolean }>();
const { open } = useConceptGallery();
const portrait = simoneArt("signature");
</script>
<template>
  <section
    id="protagonist"
    class="simone-spotlight"
    aria-labelledby="simone-title"
    data-character="C05"
  >
    <div class="simone-copy">
      <p class="eyebrow">
        {{ detail ? "C05 / CHARACTER DOSSIER" : simone.eyebrow }}
      </p>
      <p class="simone-role-label">主角 / THE PLAYER CHARACTER</p>
      <h1 id="simone-title">
        Simone <span>Carter<span class="simone-title-dot">.</span></span>
      </h1>
      <p class="simone-subtitle">{{ simone.subtitle }}</p>
      <p class="simone-introduction">{{ simone.introduction }}</p>
      <ul class="simone-facts" aria-label="Simone固定设定">
        <li v-for="fact in simone.facts" :key="fact">{{ fact }}</li>
      </ul>
      <div class="simone-actions">
        <RouterLink
          v-if="!detail"
          :to="characterPath('C05')"
          class="simone-primary"
          >阅读完整人物档案 ↗</RouterLink
        ><RouterLink :to="characterRelationsPath('C05')"
          >她与其他人的关系 ↗</RouterLink
        ><RouterLink v-if="detail" to="/storylines/revolution"
          >沿革命故事线阅读 ↗</RouterLink
        >
      </div>
      <p class="simone-concept-note">{{ simone.note }}</p>
    </div>
    <figure class="simone-signature">
      <button
        :aria-label="`放大概念图：${portrait.title}`"
        @click="open(portrait)"
      >
        <img
          :src="assetUrl(portrait.src)"
          :alt="portrait.alt"
          width="1088"
          height="1360"
          loading="eager"
          fetchpriority="high"
          decoding="async"
        /><span aria-hidden="true" class="simone-image-mark"
          >C05 / SIMONE CARTER <b>↗</b></span
        >
      </button>
      <figcaption>原创角色概念 / SPECIAL PORTRAIT</figcaption>
    </figure>
  </section>
</template>
