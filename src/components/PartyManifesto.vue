<script setup lang="ts">
import { party } from "../data/parties";
import EntityLinks from "./EntityLinks.vue";
</script>

<template>
  <section id="platform" class="party-section party-manifesto-section">
    <p class="party-platform-note">{{ party.platform.note }}</p>
    <div class="party-manifesto" aria-labelledby="manifesto-title">
      <header class="party-manifesto-header">
        <div class="party-manifesto-masthead">
          <span class="party-manifesto-mark" aria-hidden="true">PLP</span>
          <span>{{ party.platform.publication.eyebrow }}</span>
          <span class="party-manifesto-edition">NEW CARTHAGE / COLUMBIA</span>
        </div>
        <div class="party-manifesto-heading">
          <p class="place-kicker">THE PEOPLE'S PROGRAM</p>
          <h2 id="manifesto-title">{{ party.platform.publication.title }}</h2>
          <p>{{ party.platform.publication.subtitle }}</p>
          <span class="party-manifesto-ten" aria-hidden="true">10</span>
        </div>
      </header>
      <div class="party-platform">
        <article
          v-for="(point, index) in party.platform.points"
          :key="point.id"
        >
          <span class="party-point-number" aria-hidden="true">{{
            String(index + 1).padStart(2, "0")
          }}</span>
          <div class="party-point-copy">
            <h3>{{ point.title }}</h3>
            <p>{{ point.text }}</p>
            <details class="party-point-practice">
              <summary>剧情中的实践 <span aria-hidden="true">＋</span></summary>
              <EntityLinks :ids="point.missionIds" kind="mission" />
            </details>
          </div>
        </article>
      </div>
      <footer class="party-manifesto-footer">
        <p>{{ party.platform.publication.closing }}</p>
        <div>
          <span>ALL POWER TO ALL PEOPLE</span
          ><small>{{ party.platform.publication.imprint }}</small>
        </div>
      </footer>
    </div>
  </section>
</template>
