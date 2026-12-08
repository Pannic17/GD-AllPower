<script setup lang="ts">
import { RouterLink } from "vue-router";
import PlaceHero from "../components/PlaceHero.vue";
import StorySettingsSection from "../components/StorySettingsSection.vue";
import { partyArt } from "../data/parties";
import { assetUrl } from "../data/archive";
</script>
<template>
  <div class="place-page settings-page">
    <PlaceHero
      :art="partyArt('people-assembly')"
      eyebrow="A4 / THE FOUNDATIONS"
      title="基础设定"
      english="Foundations"
      intro="一座城市，一场革命。先认识故事的边界，再走进每个人的选择。"
      ><RouterLink to="/overview#fixed-settings" class="place-button"
        >阅读固定设定 ↓</RouterLink
      ><a
        :href="assetUrl('ALL_POWER_Narrative_Bible_V5.md')"
        download
        class="place-button subtle"
        >下载完整剧情文档</a
      ></PlaceHero
    >
    <div class="place-inner">
      <nav class="party-navigation" aria-label="基础设定章节">
        <RouterLink to="/overview#story-settings">故事总览</RouterLink
        ><RouterLink to="/document#doc-conversation-foundations"
          >讨论基线</RouterLink
        ><RouterLink to="/document#doc-resource-systems"
          >资源与机制草案</RouterLink
        ><RouterLink to="/overview#fixed-settings">固定设定</RouterLink
        ><RouterLink to="/overview#unresolved-settings">尚待确定</RouterLink
        ><RouterLink to="/overview#antagonist-closures">反派收束</RouterLink>
      </nav>
      <StorySettingsSection />
    </div>
  </div>
</template>
