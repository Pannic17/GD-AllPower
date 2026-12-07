<script setup lang="ts">
import { archive } from "../data/archive";
import ArchiveStats from "../components/ArchiveStats.vue";
</script>
<template>
  <section id="story-settings" class="merged-section">
    <header class="merged-section-heading">
      <p class="place-kicker">THE STORY / 美国篇 V5.0</p>
      <h2>故事与固定设定</h2>
      <p>1963—1972 · New Carthage / 新迦太基</p>
    </header>
    <ArchiveStats />
    <div class="grid-2">
      <section>
        <h2 class="section-head">固定设定</h2>
        <ol class="rule-list">
          <li v-for="rule in archive.fixedRules" :key="rule">{{ rule }}</li>
        </ol>
      </section>
      <section>
        <h2 class="section-head">尚待确定</h2>
        <ul class="rule-list">
          <li v-for="item in archive.unresolved" :key="item">{{ item }}</li>
        </ul>
      </section>
    </div>
    <h2 class="section-head">主要反派的剧情收束</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>人物</th>
            <th>主要对抗形式</th>
            <th>命运方向</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in archive.closures" :key="row[0]">
            <td v-for="(cell, i) in row" :key="i">{{ cell }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
