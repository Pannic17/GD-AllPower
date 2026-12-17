<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import page from "../../content/simone-page.json";
import { simone, simoneArt } from "../data/simone";
import { assetUrl } from "../data/archive";
import { profileById } from "../data/people";
import CharacterPortrait from "../components/CharacterPortrait.vue";
import ProtagonistBiography from "../components/ProtagonistBiography.vue";
import ProtagonistConnections from "../components/ProtagonistConnections.vue";
import { useConceptGallery } from "../composables/useConceptGallery";
import { useScrollScenes } from "../composables/useScrollScenes";

const root = ref<HTMLElement>();
const dossierOpen = ref(true);
const route = useRoute();
const profile = profileById("C05")!;
const portrait = simoneArt("signature");
const { open } = useConceptGallery();
const motion = useScrollScenes(root);
async function revealAnchor() {
  if (
    ["#background", "#timeline"].includes(route.hash) ||
    route.hash.startsWith("#simone-")
  ) {
    dossierOpen.value = true;
    await nextTick();
    document
      .getElementById(route.hash.slice(1))
      ?.scrollIntoView({ block: "start" });
  }
}
watch(() => route.hash, revealAnchor);
onMounted(revealAnchor);
</script>
<template>
  <article
    ref="root"
    class="simone-feature"
    :class="{ 'motion-enabled': motion.enabled.value }"
  >
    <nav class="simone-local-nav" aria-label="主角页面导航">
      <span>B1 / HER STORY</span>
      <div>
        <RouterLink to="/protagonist#relationships">她与身边的人 ↘</RouterLink
        ><RouterLink to="/characters">角色档案 ↗</RouterLink>
      </div>
    </nav>

    <header id="protagonist" class="simone-cover" data-scroll-scene>
      <div class="simone-cover-inner">
        <div class="simone-cover-title simone-copy-reveal">
          <p class="simone-eyebrow">{{ page.hero.eyebrow }} · NEW CARTHAGE</p>
          <h1 aria-label="Simone Carter">
            <span>SIMONE</span
            ><span>CARTER<span class="simone-name-dot">.</span></span>
          </h1>
          <p class="simone-chinese-title">{{ page.hero.titleZh }}</p>
        </div>
        <figure
          class="simone-postcard simone-cover-card"
          style="--card-angle: 5deg"
        >
          <div class="simone-card-motion">
            <button
              class="simone-photo"
              :aria-label="`放大概念图：${portrait.title}`"
              @click="open(portrait)"
            >
              <img
                :src="assetUrl(portrait.src)"
                :alt="portrait.alt"
                width="1000"
                height="1250"
                fetchpriority="high"
                decoding="async"
              /><span class="simone-photo-open" aria-hidden="true">↗</span>
            </button>
          </div>
          <figcaption>
            <span>SC / 01</span><span>SIMONE CARTER · ORIGINAL CHARACTER</span>
          </figcaption>
        </figure>
        <div class="simone-cover-intro simone-copy-reveal">
          <h2>{{ page.hero.headline }}</h2>
          <p>{{ page.hero.description }}</p>
          <ul class="simone-identity-line" aria-label="Simone固定身份">
            <li v-for="fact in simone.facts" :key="fact">{{ fact }}</li>
          </ul>
          <div class="simone-scroll-hint">
            <a href="#/protagonist#her-life"
              >向下，走进她的生活 <span aria-hidden="true">↓</span></a
            ><button
              v-if="motion.available.value"
              class="simone-motion-toggle"
              :aria-pressed="!motion.enabled.value"
              @click="motion.toggle"
            >
              {{ motion.enabled.value ? "暂停动效" : "开启动效" }}</button
            ><span
              v-if="motion.available.value"
              class="simone-motion-state"
              aria-live="polite"
              >{{ motion.enabled.value ? "滚动展开已开启" : "静态浏览" }}</span
            >
          </div>
        </div>
      </div>
    </header>

    <div
      id="her-life"
      class="simone-life-scenes"
      aria-label="Simone的生活明信片"
    >
      <section
        v-for="(chapter, index) in page.chapters"
        :id="`life-${chapter.key}`"
        :key="chapter.key"
        class="simone-life-scene"
        :class="{ 'scene-reverse': index % 2 === 1 }"
        data-scroll-scene
      >
        <div class="simone-scene-copy simone-copy-reveal">
          <p class="simone-eyebrow">{{ chapter.kicker }}</p>
          <h2>{{ chapter.title }}</h2>
          <h3>{{ chapter.subtitle }}</h3>
          <p v-for="paragraph in chapter.paragraphs" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>
        <figure
          class="simone-postcard simone-life-card"
          :style="{ '--card-angle': index % 2 === 1 ? '4deg' : '-4deg' }"
        >
          <div class="simone-card-motion">
            <button
              class="simone-photo"
              :aria-label="`放大概念图：${simoneArt(chapter.key).title}`"
              @click="open(simoneArt(chapter.key))"
            >
              <img
                :src="assetUrl(simoneArt(chapter.key).src)"
                :alt="simoneArt(chapter.key).alt"
                width="1672"
                height="941"
                loading="lazy"
                decoding="async"
              /><span class="simone-photo-open" aria-hidden="true">↗</span>
            </button>
          </div>
          <figcaption>
            <span>SC / 0{{ index + 2 }}</span
            ><span
              >{{ simoneArt(chapter.key).title }} ·
              {{ simoneArt(chapter.key).year }}</span
            >
          </figcaption>
        </figure>
      </section>
    </div>

    <section class="simone-life-statement">
      <p class="simone-eyebrow">{{ page.ending.kicker }}</p>
      <h2>{{ page.ending.title }}</h2>
      <p>{{ page.ending.text }}</p>
      <span aria-hidden="true">SC.</span>
    </section>

    <section
      id="background"
      class="simone-dossier-section simone-dossier-shelf"
    >
      <header>
        <p class="simone-eyebrow">{{ page.biography.kicker }}</p>
        <h2>{{ page.biography.title }}</h2>
        <p>{{ page.biography.intro }}</p>
      </header>
      <details
        class="simone-full-dossier"
        :open="dossierOpen"
        @toggle="dossierOpen = ($event.target as HTMLDetailsElement).open"
      >
        <summary>
          <span>{{
            dossierOpen ? "她的完整档案 · 点击收起" : "展开她的完整档案"
          }}</span><span aria-hidden="true">＋</span>
        </summary>
        <div class="simone-dossier-body">
          <nav class="simone-dossier-index" aria-label="完整档案章节">
            <RouterLink to="/protagonist#simone-identity"
              >身份与设定</RouterLink
            >
            <RouterLink to="/protagonist#simone-background"
              >背景故事</RouterLink
            >
            <RouterLink to="/protagonist#simone-character"
              >性格与矛盾</RouterLink
            >
            <RouterLink to="/protagonist#simone-responsibility"
              >行动职责</RouterLink
            >
            <RouterLink to="/protagonist#simone-arc">人生轨迹</RouterLink>
            <RouterLink to="/protagonist#simone-everyday">日常生活</RouterLink>
            <RouterLink to="/protagonist#simone-open-questions"
              >尚未确定</RouterLink
            >
          </nav>
          <section class="simone-original-background">
            <h3>从私人保护，走向公共责任。</h3>
            <div class="simone-profile-intro">
              <CharacterPortrait id="C05" caption />
              <div class="simone-background-columns">
                <p v-for="paragraph in profile.background" :key="paragraph">
                  {{ paragraph }}
                </p>
              </div>
            </div>
          </section>
          <div class="simone-core-motives">
            <article>
              <h3>她想守住的</h3>
              <p>{{ profile.motivation }}</p>
            </article>
            <article>
              <h3>她必须面对的</h3>
              <p>{{ profile.conflict }}</p>
            </article>
          </div>
          <span id="timeline" /><ProtagonistBiography :show-missions="false" />
        </div>
      </details>
      <nav class="simone-downloads" aria-label="主角资料下载">
        <a :href="assetUrl('ALL_POWER_Protagonist_Atlas.md')" download
          >完整人物文档 ↓</a
        ><a :href="assetUrl('ALL_POWER_Simone_Character_Design.md')" download
          >视觉设计规范 ↓</a
        >
      </nav>
      <p class="simone-art-note">原创角色与场景概念图。{{ simone.note }}</p>
    </section>

    <ProtagonistConnections />
  </article>
</template>
