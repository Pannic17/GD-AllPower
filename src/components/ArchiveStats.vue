<script setup lang="ts">
import { archive } from "../data/archive";
</script>
<template>
  <div class="stats">
    <div class="stat">
      <strong>{{
        archive.missions.filter((m) => m.type === "main").length
      }}</strong
      ><small>主线任务</small>
    </div>
    <div class="stat"><strong>21</strong><small>终章分支</small></div>
    <div class="stat"><strong>08</strong><small>尾声候选</small></div>
    <div class="stat">
      <strong>{{ archive.characters.length }}</strong><small>虚构人物</small>
    </div>
  </div>
</template>
