<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import type { FactionEntry } from "../types/factions";
import { characterById } from "../data/archive";
import { characterPath, profileById } from "../data/people";
import CharacterPortrait from "./CharacterPortrait.vue";

const props = defineProps<{ entry: FactionEntry }>();
const people = computed(() =>
  props.entry.characterIds.map((id) => {
    const profile = profileById(id);
    const tagline = profile?.tagline.trim() || "";
    const premise = profile?.motivation.trim() || tagline;
    return {
      id,
      character: characterById(id)!,
      tagline: tagline !== premise ? tagline : "",
      premise,
    };
  }),
);
</script>

<template>
  <section
    class="faction-people-section"
    :aria-labelledby="`people-${entry.id}`"
  >
    <header class="faction-section-label">
      <p class="eyebrow">THE PEOPLE BEHIND THE POWER</p>
      <h3 :id="`people-${entry.id}`">相关人物</h3>
      <p>从人物认识这股力量。职位与独立身份沿用人物档案，联系不等于隶属。</p>
    </header>
    <div class="faction-people">
      <RouterLink
        v-for="(person, index) in people"
        :key="person.id"
        :to="characterPath(person.id)"
        class="faction-person"
      >
        <CharacterPortrait :id="person.id" :priority="index < 2" />
        <div class="faction-person-copy">
          <strong>{{ person.character.name }}</strong>
          <small class="faction-person-role">{{ person.character.role }}</small>
          <p v-if="person.tagline" class="faction-person-tagline">
            {{ person.tagline }}
          </p>
          <p v-if="person.premise" class="faction-person-premise">
            {{ person.premise }}
          </p>
          <span class="faction-person-read">人物档案与关系 ↗</span>
        </div>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.faction-people-section {
  margin: 30px 0 42px;
}
.faction-people-section > .faction-section-label {
  margin-top: 0;
}
.faction-people {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}
.faction-person {
  display: grid;
  grid-template-columns: minmax(140px, 32%) minmax(0, 1fr);
  min-height: 240px;
  min-width: 0;
  align-items: stretch;
  overflow: hidden;
  border: 1px solid var(--border-soft);
  background: var(--surface);
  color: var(--text);
  text-decoration: none;
}
.faction-person:is(:hover, :focus-visible) {
  border-color: var(--institution-color, var(--accent));
}
.faction-person:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}
.faction-person :deep(.character-portrait) {
  margin: 0;
  height: 100%;
}
.faction-person :deep(.character-portrait img) {
  width: 100%;
  height: 100%;
  min-height: 240px;
  object-fit: cover;
  object-position: center 28%;
}
.faction-person > .faction-person-copy {
  display: flex;
  flex-direction: column;
  align-items: start;
  padding: 24px;
  min-width: 0;
}
.faction-person strong {
  font: 700 clamp(19px, 1.8vw, 25px)/1.4 var(--serif);
  overflow-wrap: anywhere;
}
.faction-person .faction-person-role {
  margin: 12px 0 0;
  color: var(--text-muted);
  font: 500 12px/1.85 var(--sans);
}
.faction-person .faction-person-tagline {
  margin: 18px 0 7px;
  color: var(--text);
  font: 600 14px/1.7 var(--serif);
}
.faction-person .faction-person-premise {
  margin: 0 0 22px;
  color: var(--text);
  font: 500 15px/1.85 var(--sans);
  text-wrap: pretty;
}
.faction-person-role + .faction-person-premise {
  margin-top: 18px;
}
.faction-person .faction-person-read {
  margin-top: auto;
  padding-top: 8px;
  color: var(--accent);
  font-size: 11px;
}
@media (max-width: 1100px) {
  .faction-people {
    grid-template-columns: minmax(0, 1fr);
  }
  .faction-person {
    grid-template-columns: 165px minmax(0, 1fr);
    min-height: 220px;
  }
  .faction-person :deep(.character-portrait img) {
    min-height: 220px;
  }
}
@media (max-width: 520px) {
  .faction-people {
    gap: 16px;
  }
  .faction-person {
    grid-template-columns: 112px minmax(0, 1fr);
  }
  .faction-person > .faction-person-copy {
    padding: 18px 15px;
  }
  .faction-person strong {
    font-size: 19px;
  }
  .faction-person .faction-person-role {
    font-size: 11px;
    line-height: 1.8;
  }
  .faction-person .faction-person-tagline {
    margin-top: 14px;
    font-size: 13px;
  }
  .faction-person .faction-person-premise {
    margin-bottom: 18px;
    font-size: 13px;
  }
}
@media print {
  .faction-people {
    display: block;
  }
  .faction-person {
    break-inside: avoid;
    margin-bottom: 15px;
    border-color: #aaa;
    background: transparent;
    color: #222;
  }
}
</style>
