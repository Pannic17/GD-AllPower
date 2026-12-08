<script setup lang="ts">
import { RouterLink, useRoute } from "vue-router";
import { assetUrl } from "../data/archive";
import { party } from "../data/parties";
import {
  historyGuide,
  historySource,
  historySourceNumber,
} from "../data/black-panther-history";
import EntityLinks from "./EntityLinks.vue";
const route = useRoute();
</script>

<template>
  <section id="historical-party" class="party-section history-primer">
    <header class="party-section-heading history-primer-heading">
      <p class="place-kicker">THE BLACK PANTHER PARTY / HISTORICAL READER</p>
      <h2>{{ historyGuide.title }}</h2>
      <p>{{ party.history.text }}</p>
      <p class="history-primer-deck">{{ historyGuide.introduction }}</p>
      <div class="history-primer-actions">
        <span>{{ historyGuide.topics.length }} 个历史主题 · 逐段附资料出处</span
        ><a
          :href="assetUrl('ALL_POWER_Black_Panther_History.md')"
          download
          class="place-text-link"
          >下载历史导读 ↧</a
        >
      </div>
    </header>
    <p class="history-primer-boundary">{{ historyGuide.boundary }}</p>
    <nav class="history-primer-navigation" aria-label="黑豹党历史主题">
      <RouterLink
        v-for="(topic, index) in historyGuide.topics"
        :key="topic.id"
        :to="{ path: route.path, query: route.query, hash: `#bpp-${topic.id}` }"
        ><span>{{ String(index + 1).padStart(2, "0") }}</span
        >{{ topic.shortTitle }}</RouterLink
      >
    </nav>
    <div class="history-primer-grid">
      <article
        v-for="(topic, index) in historyGuide.topics"
        :id="`bpp-${topic.id}`"
        :key="topic.id"
        class="history-primer-topic"
      >
        <header>
          <span class="history-primer-number" aria-hidden="true">{{
            String(index + 1).padStart(2, "0")
          }}</span>
          <div>
            <p class="place-kicker">{{ topic.period }}</p>
            <h3>{{ topic.title }}</h3>
          </div>
        </header>
        <p
          v-for="(paragraph, paragraphIndex) in topic.paragraphs"
          :key="paragraphIndex"
          class="history-primer-paragraph"
        >
          {{ paragraph.text
          }}<sup
            ><a
              v-for="id in paragraph.sourceIds"
              :key="id"
              :href="historySource(id).url"
              :title="`${historySource(id).publisher}：${historySource(id).title}`"
              :aria-label="`资料${historySourceNumber(id)}：${historySource(id).title}`"
              target="_blank"
              rel="noopener noreferrer"
              >[{{ historySourceNumber(id) }}]</a
            ></sup
          >
        </p>
        <details class="history-primer-adaptation">
          <summary>
            在 ALL POWER 中的改编 <span aria-hidden="true">＋</span>
          </summary>
          <p>{{ topic.adaptation.text }}</p>
          <EntityLinks :ids="topic.adaptation.missionIds" kind="mission" />
        </details>
      </article>
    </div>
    <aside class="history-primer-reading-note">
      <p class="place-kicker">READING THE RECORD</p>
      <h3>怎样使用这些历史资料</h3>
      <p>{{ historyGuide.readingNote }}</p>
    </aside>
    <div class="history-primer-comparison">
      <h3>{{ party.history.title }}</h3>
      <div class="table-wrap">
        <table class="party-history-table">
          <thead>
            <tr>
              <th>比较项</th>
              <th>真实历史与资料语境</th>
              <th>游戏中的改编</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in party.history.differences" :key="row[0]">
              <th>{{ row[0] }}</th>
              <td>{{ row[1] }}</td>
              <td>{{ row[2] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="history-primer-game-boundary">
        {{ historyGuide.gameBoundary
        }}<sup
          ><a
            v-for="id in historyGuide.gameBoundarySourceIds"
            :key="id"
            :href="historySource(id).url"
            target="_blank"
            rel="noopener noreferrer"
            :title="historySource(id).title"
            >[{{ historySourceNumber(id) }}]</a
          ></sup
        >
      </p>
    </div>
    <details class="history-primer-sources">
      <summary>
        历史导读资料目录 <span>{{ historyGuide.sources.length }} 项</span>
      </summary>
      <ol>
        <li v-for="source in historyGuide.sources" :key="source.id">
          <a :href="source.url" target="_blank" rel="noopener noreferrer"
            >{{ source.title }} ↗</a
          ><small>{{ source.publisher }}</small>
        </li>
      </ol>
    </details>
    <div class="party-sources">
      <a
        v-for="source in party.sources"
        :key="source.id"
        :href="source.url"
        target="_blank"
        rel="noopener noreferrer"
        >{{ source.title }} ↗</a
      ><RouterLink to="/history">打开完整历史映射与真实人物资料 →</RouterLink>
    </div>
  </section>
</template>
