<script setup lang="ts">
import { city } from "../data/city";
import { assetUrl } from "../data/archive";
</script>
<template>
  <section
    id="civic-symbols"
    class="civic-symbols"
    aria-labelledby="civic-symbols-title"
  >
    <header class="place-section-heading">
      <div>
        <p class="place-kicker">TWO FLAGS. ONE SHARED WORLD.</p>
        <h2 id="civic-symbols-title">{{ city.symbols.title }}</h2>
      </div>
      <p>{{ city.symbols.intro }}</p>
    </header>
    <div class="civic-flag-grid">
      <article
        v-for="flag in city.symbols.flags"
        :key="flag.id"
        class="civic-flag"
        :aria-labelledby="'flag-title-' + flag.id"
      >
        <a
          class="civic-flag-image"
          :href="assetUrl(flag.src)"
          target="_blank"
          rel="noopener"
          :aria-label="'打开' + flag.name + '标准图（新窗口）'"
        >
          <img
            :src="assetUrl(flag.src)"
            :alt="flag.alt"
            width="900"
            height="600"
            loading="lazy"
            decoding="async"
          />
          <span aria-hidden="true">查看标准图 ↗</span>
        </a>
        <div class="civic-flag-body">
          <div class="civic-flag-label">
            <span>{{ flag.kind }} / {{ flag.english }}</span
            ><span>{{ flag.ratio }} <small>高:宽</small></span>
          </div>
          <h3 :id="'flag-title-' + flag.id">{{ flag.name }}</h3>
          <p class="civic-flag-subtitle">{{ flag.subtitle }}</p>
          <p>{{ flag.description }}</p>
          <dl class="civic-flag-meanings">
            <div v-for="meaning in flag.meanings" :key="meaning.title">
              <dt>{{ meaning.title }}</dt>
              <dd>{{ meaning.text }}</dd>
            </div>
          </dl>
          <p class="civic-flag-usage">{{ flag.usage }}</p>
          <div class="civic-flag-palette" :aria-label="flag.name + '配色'">
            <span
              v-for="color in flag.palette"
              :key="color.hex"
              :title="color.name + ' ' + color.hex"
              ><i
                :style="{ backgroundColor: color.hex }"
                aria-hidden="true"
              />{{ color.name }}</span
            >
          </div>
          <div class="civic-flag-downloads">
            <a :href="assetUrl(flag.src)" :download="flag.id + '.svg'"
              >下载 SVG ↧</a
            ><a :href="assetUrl(flag.png)" :download="flag.id + '.png'"
              >下载高清 PNG ↧</a
            >
          </div>
          <details class="civic-flag-references">
            <summary>设计参考与现实资料</summary>
            <ul>
              <li v-for="reference in flag.references" :key="reference.url">
                <a
                  :href="reference.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  >{{ reference.label }} ↗</a
                >
                <p>{{ reference.note }}</p>
              </li>
            </ul>
          </details>
        </div>
      </article>
    </div>
    <p class="civic-symbols-note">{{ city.symbols.note }}</p>
  </section>
</template>
