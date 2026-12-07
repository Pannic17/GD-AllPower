<script setup lang="ts">
import { RouterLink } from "vue-router";
import { archive, characterById } from "../data/archive";
import { characterPath } from "../data/people";
import { settingGuides, closurePeople } from "../data/settings";
import ArchiveStats from "./ArchiveStats.vue";
import ConceptImage from "./ConceptImage.vue";
import CharacterPortrait from "./CharacterPortrait.vue";
import EntityLinks from "./EntityLinks.vue";
</script>
<template>
  <section id="story-settings" class="settings-intro">
    <p class="place-kicker">1963—1972 / NEW CARTHAGE</p>
    <h2>一座城市，<br />一场革命。</h2>
    <p>
      故事从街头生活走向社区建设，经历领袖更替、信任破裂与最后革命。不同路线改变革命的高点，也留下不同的社会遗产；人物的固定身份与关键事件构成共同的叙事基础。
    </p>
    <ArchiveStats />
    <div class="settings-entry-links">
      <RouterLink to="/city">认识故事发生的城市 ↗</RouterLink
      ><RouterLink to="/parties">了解黑豹解放党 ↗</RouterLink
      ><RouterLink to="/storylines">选择不同故事线 ↗</RouterLink>
    </div>
  </section>
  <section id="fixed-settings" class="settings-section">
    <header class="settings-section-heading">
      <p class="place-kicker">
        THE CANON /
        {{ String(archive.fixedRules.length).padStart(2, "0") }} FOUNDATIONS
      </p>
      <h2>固定的事实，开放的道路。</h2>
      <p>
        以下{{
          archive.fixedRules.length
        }}项为V5.0及后续确认的固定设定。每项附上相关场景与阅读链接，供继续了解。
      </p>
    </header>
    <div class="settings-rule-grid">
      <article
        v-for="(rule, index) in archive.fixedRules"
        :key="rule"
        class="setting-rule"
      >
        <ConceptImage
          v-if="settingGuides[index]?.art"
          :art="settingGuides[index]!.art!"
        /><RouterLink
          v-else
          :to="characterPath(settingGuides[index]!.portraitId!)"
          class="settings-person-image"
          ><CharacterPortrait :id="settingGuides[index]!.portraitId!" /><span
            >阅读人物档案 ↗</span
          ></RouterLink
        >
        <div class="setting-rule-copy">
          <p class="place-kicker">
            <b>{{ String(index + 1).padStart(2, "0") }}</b> /
            {{ settingGuides[index]!.label }}
          </p>
          <h3>{{ settingGuides[index]!.title }}</h3>
          <p class="setting-rule-text">{{ rule }}</p>
          <div class="setting-rule-links">
            <RouterLink
              v-for="link in settingGuides[index]!.links"
              :key="link.to"
              :to="link.to"
              >{{ link.label }} ↗</RouterLink
            >
          </div>
          <div class="setting-rule-missions">
            <EntityLinks
              :ids="settingGuides[index]!.missionIds"
              kind="mission"
            />
          </div>
        </div>
      </article>
    </div>
  </section>
  <section
    id="unresolved-settings"
    class="settings-section settings-unresolved"
  >
    <header class="settings-section-heading">
      <p class="place-kicker">ROOM TO WRITE</p>
      <h2>留给后续创作的空间。</h2>
      <p>以下事项仍待确定，与上方固定事实分开阅读。</p>
    </header>
    <ol>
      <li v-for="(item, index) in archive.unresolved" :key="item">
        <span>{{ String(index + 1).padStart(2, "0") }}</span>
        <p>{{ item }}</p>
      </li>
    </ol>
    <RouterLink class="place-text-link" to="/document"
      >结合完整剧情继续核对 →</RouterLink
    >
  </section>
  <section id="antagonist-closures" class="settings-section">
    <header class="settings-section-heading">
      <p class="place-kicker">POWER HAS DIFFERENT ENDINGS</p>
      <h2>对抗之后，<br />各自走向不同的结局。</h2>
      <p>
        政治、司法、医学调查与个人背叛拥有不同的收束方式。下列沿用既有命运方向，具体结果仍由对应路线决定。
      </p>
    </header>
    <div class="settings-closure-grid">
      <article
        v-for="(row, index) in archive.closures"
        :key="row[0]"
        class="settings-closure-card"
      >
        <RouterLink
          :to="characterPath(closurePeople[index]!)"
          class="settings-closure-person"
          ><CharacterPortrait :id="closurePeople[index]!" />
          <div>
            <p class="place-kicker">{{ closurePeople[index] }}</p>
            <h3>{{ row[0] }}</h3>
            <small>{{ characterById(closurePeople[index]!)?.role }}</small>
          </div></RouterLink
        >
        <dl>
          <dt>主要对抗形式</dt>
          <dd>{{ row[1] }}</dd>
          <dt>命运方向</dt>
          <dd>{{ row[2] }}</dd>
        </dl>
        <RouterLink
          :to="characterPath(closurePeople[index]!)"
          class="place-text-link"
          >人物背景与关系 ↗</RouterLink
        >
      </article>
    </div>
  </section>
  <div class="settings-footer">
    <p>
      场景图与人物肖像均为虚构创作概念；历史原型与真实事件从历史映射另行阅读。
    </p>
    <RouterLink to="/chapters" class="place-button">进入逐幕剧情 →</RouterLink>
  </div>
</template>
