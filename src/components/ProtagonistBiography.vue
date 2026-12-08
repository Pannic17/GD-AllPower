<script setup lang="ts">
import { simone } from "../data/simone";
import EntityLinks from "./EntityLinks.vue";
withDefaults(defineProps<{ showMissions?: boolean }>(), { showMissions: true });
const dossier = simone.dossier;
</script>
<template>
  <div class="protagonist-biography">
    <p class="people-draft-note">{{ dossier.note }}</p>
    <section id="simone-identity" class="simone-dossier-section">
      <h3>身份与固定设定</h3>
      <dl class="simone-identity-grid">
        <div v-for="fact in dossier.facts" :key="fact.label">
          <dt>{{ fact.label }}</dt>
          <dd>
            <strong>{{ fact.value }}</strong>
            <p>{{ fact.note }}</p>
          </dd>
        </div>
      </dl>
    </section>
    <section id="simone-background" class="simone-dossier-section">
      <h3>生活经历与背景故事</h3>
      <article
        v-for="(block, index) in dossier.background"
        :key="block.id"
        class="simone-biography-chapter"
      >
        <span class="eyebrow"
          >{{ String(index + 1).padStart(2, "0") }} / HER STORY</span
        >
        <h4>{{ block.title }}</h4>
        <p v-for="paragraph in block.paragraphs" :key="paragraph">
          {{ paragraph }}
        </p>
      </article>
    </section>
    <section id="simone-character" class="simone-dossier-section">
      <h3>性格、长处与矛盾</h3>
      <div class="simone-trait-grid">
        <article v-for="trait in dossier.traits" :key="trait.title">
          <h4>{{ trait.title }}</h4>
          <p>{{ trait.strength }}</p>
          <p class="simone-tension">{{ trait.tension }}</p>
        </article>
      </div>
    </section>
    <section id="simone-responsibility" class="simone-dossier-section">
      <h3>玩家扮演的是怎样的行动者</h3>
      <article
        v-for="item in dossier.responsibilities"
        :key="item.title"
        class="simone-responsibility"
      >
        <h4>{{ item.title }}</h4>
        <p>{{ item.text }}</p>
      </article>
    </section>
    <section id="simone-arc" class="simone-dossier-section">
      <h3>从校门之前，到革命之后</h3>
      <ol class="simone-arc">
        <li v-for="stage in dossier.arc" :key="stage.title">
          <span class="eyebrow">{{ stage.years }}</span>
          <h4>{{ stage.title }}</h4>
          <p>{{ stage.text }}</p>
          <EntityLinks
            v-if="showMissions"
            :ids="stage.missionIds"
            kind="mission"
          />
        </li>
      </ol>
    </section>
    <section id="simone-everyday" class="simone-dossier-section">
      <h3>外观、表达与私人生活</h3>
      <article
        v-for="item in dossier.everyday"
        :key="item.title"
        class="simone-responsibility"
      >
        <h4>{{ item.title }}</h4>
        <p>{{ item.text }}</p>
      </article>
    </section>
    <section
      id="simone-open-questions"
      class="simone-dossier-section simone-unwritten"
    >
      <h3>保留给后续创作的内容</h3>
      <p>以下没有被概念图或本次扩写自动确定。</p>
      <ul>
        <li v-for="item in dossier.openQuestions" :key="item">{{ item }}</li>
      </ul>
    </section>
  </div>
</template>
