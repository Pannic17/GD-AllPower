<script setup lang="ts">
import { archive } from "../data/archive";
import SectionHeading from "../components/SectionHeading.vue";
</script>
<template>
  <SectionHeading
    eyebrow="WHO HOLDS POWER / 领导权更迭"
    title="权力与责任的接替"
    english="Power Transitions"
    number="04"
    intro="五次领导阶段，最终走向统一组织的终结。"
  />
  <div class="flow">
    <div v-for="(item, i) in archive.leadership" :key="i">
      <small>{{ String(i + 1).padStart(2, "0") }} / {{ item.years }}</small>
      <h3>{{ item.leader }}</h3>
      <p>{{ item.note }}</p>
      <span>{{ item.missions }}</span>
    </div>
  </div>
  <div class="note">
    以上为党内领导权变化。州政府、医疗机构、地方资本与FBI各有独立权力体系，不能视作彼此严格行政隶属。
  </div>
  <h2 class="section-head">核心人物的任务归属</h2>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>人物</th>
          <th>任务范围</th>
          <th>人物高潮</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in archive.ownership" :key="row[0]">
          <td v-for="(cell, i) in row" :key="i">{{ cell }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
