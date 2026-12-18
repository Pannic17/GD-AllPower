<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { guides, type Reading } from "../data/chapter-guides";
import { archive, assetUrl, missionById } from "../data/archive";
import { profileById } from "../data/people";
import { useDetail } from "../composables/useDetail";

const props = defineProps<{ chapterId: string; activeRoute?: string }>();
const emit = defineEmits<{ selectRoute: [id: string] }>();
const route = useRoute();
const { open } = useDetail();
const guide = computed(() => guides[props.chapterId]);
const focus = ref(0);
const identity = ref(5);
const branch = computed(() =>
  archive.routes.findIndex((r) => r.id === props.activeRoute),
);
const selected = computed(() =>
  guide.value.layout === "routes" ? branch.value : focus.value,
);
const portrait = (id: string) => assetUrl(profileById(id)!.portrait.src);
const reading = computed<Reading>(() => {
  const { layout, nodes } = guide.value;
  if (layout === "routes") {
    return (
      nodes[branch.value] ?? {
        title: "共同前奏",
        note: "Trey 遇害后，Robert 在葬礼后第二次接掌党务。老兵营地被清除，把危机推向全城。到 M63，先前积累的社区力量决定革命能走多远。五条路线互斥，最终都汇入 M64。",
        tasks: ["M59", "M60", "M61", "M62", "M63", "M64"],
      }
    );
  }
  const choice = nodes[focus.value];
  if (layout === "endings") {
    const life = nodes[identity.value];
    return {
      title: choice.title + " / " + life.title,
      note: choice.note + life.note,
      tasks: [...choice.tasks, ...life.tasks],
    };
  }
  return choice;
});
const tasks = computed(() => reading.value.tasks.map((id) => missionById(id)!));
const featured = computed(
  () =>
    tasks.value.find((m) => m.id === reading.value.sceneId) ?? tasks.value[0],
);
const scene = computed(() => featured.value.illustration);
watch(
  () => route.hash,
  (hash) => {
    const i = guide.value.nodes.findIndex((n) =>
      n.tasks.includes(hash.slice(1)),
    );
    if (i < 0) return;
    if (guide.value.layout === "endings" && i >= 4) identity.value = i;
    else focus.value = i;
  },
  { immediate: true },
);
function choose(i: number) {
  if (guide.value.layout === "routes")
    emit("selectRoute", archive.routes[i]?.id ?? "");
  else if (guide.value.layout === "endings" && i >= 4) identity.value = i;
  else focus.value = i;
}
</script>
<template>
  <section
    id="chapter-guide"
    class="chapter-guide"
    aria-labelledby="guide-heading"
  >
    <div class="guide-board">
      <div class="guide-main">
        <div class="guide-meta">
          <span>互动图解</span><i></i>{{ guide.kind }}
        </div>
        <h2 id="guide-heading">{{ guide.title }}</h2>
        <p class="guide-hint">{{ guide.hint }}</p>
        <div
          v-if="guide.layout === 'network'"
          class="web"
          role="group"
          :aria-label="guide.kind"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              v-for="(end, i) in ['18 23', '82 23', '18 77', '82 77']"
              :key="end"
              :d="'M50 50 L' + end"
              vector-effect="non-scaling-stroke"
              :class="{ lit: selected === 0 || selected === i + 1 }"
            />
          </svg>
          <button
            v-for="(n, i) in guide.nodes"
            :key="n.label"
            class="web-person"
            :aria-pressed="selected === i"
            @click="choose(i)"
          >
            <img :src="portrait(n.person!)" alt="" width="66" height="66" />
            <span
              ><b>{{ n.label }}</b
              ><small>{{ n.detail }}</small></span
            >
          </button>
        </div>
        <div
          v-else-if="guide.layout === 'chain'"
          class="chain"
          role="group"
          :aria-label="guide.kind"
        >
          <button
            v-for="(n, i) in guide.nodes"
            :key="n.label"
            class="chain-step"
            :aria-pressed="selected === i"
            @click="choose(i)"
          >
            <span class="step-dot"></span
            ><img :src="portrait(n.person!)" alt="" width="38" height="38" />
            <span
              ><b>{{ n.label }}</b
              ><small>{{ n.detail }}</small></span
            ><em
              >{{ n.tasks[0]
              }}<template v-if="n.tasks.length > 1"
                >–{{ n.tasks[n.tasks.length - 1] }}</template
              ></em
            >
          </button>
        </div>
        <div
          v-else-if="guide.layout === 'compare'"
          class="compare"
          role="group"
          :aria-label="guide.kind"
        >
          <div class="pair heads">
            <span v-for="col in guide.columns" :key="col">{{ col }}</span>
          </div>
          <button
            v-for="(n, i) in guide.nodes"
            :key="n.label"
            class="pair"
            :aria-pressed="selected === i"
            @click="choose(i)"
          >
            <span>{{ n.label }}</span><span>{{ n.detail }}</span>
          </button>
        </div>
        <div
          v-else-if="guide.layout === 'routes'"
          class="fork"
          role="group"
          aria-label="互斥路线"
        >
          <button
            class="common"
            :aria-pressed="selected === -1"
            @click="choose(-1)"
          >
            M59 — M63　共同前奏
          </button>
          <div class="paths">
            <button
              v-for="(n, i) in guide.nodes"
              :key="n.label"
              :aria-pressed="selected === i"
              @click="choose(i)"
            >
              <em>{{ archive.routes[i].id }}</em><b>{{ n.label }}</b
              ><small>{{ n.detail }}</small>
            </button>
          </div>
          <button class="common" @click="open('mission', 'M64')">
            M64　共同收束 · 最后的黑豹 ↗
          </button>
        </div>
        <div v-else class="outcomes">
          <button class="common" @click="open('mission', 'E01')">
            E01　Robert 前往好莱坞 · 固定归宿 ↗
          </button>
          <fieldset v-for="(label, j) in ['法律处境', '社会身份']" :key="label">
            <legend>{{ label }}</legend>
            <div>
              <button
                v-for="i in j === 0 ? [0, 1, 2, 3] : [4, 5]"
                :key="i"
                :aria-pressed="i === (j === 0 ? focus : identity)"
                @click="choose(i)"
              >
                {{ guide.nodes[i].label }}
              </button>
            </div>
          </fieldset>
          <button class="common" @click="open('mission', 'E08')">
            E08　革命之后 · 重返城市 ↗
          </button>
        </div>
      </div>
      <div class="guide-reading" aria-live="polite" aria-atomic="true">
        <div class="guide-still">
          <img
            :key="scene.src"
            :src="assetUrl(scene.src)"
            :alt="scene.alt"
            width="1600"
            height="900"
          />
          <span>{{ featured.id }}　/　{{ featured.title }}</span>
        </div>
        <div class="guide-copy">
          <h3>{{ reading.title }}</h3>
          <p>{{ reading.note }}</p>
          <div class="guide-tasks" role="group" aria-label="查看相关任务原文">
            <button
              v-for="task in tasks"
              :key="task.id"
              @click="open('mission', task.id)"
            >
              <em>{{ task.id }}</em> {{ task.title }} ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.chapter-guide {
  container-type: inline-size;
  margin: 28px 0 50px;
  color: var(--text);
  scroll-margin-top: 26px;
}
.guide-board {
  display: grid;
  grid-template-columns: minmax(0, 1.26fr) minmax(0, 1fr);
  border: 1px solid var(--border);
  background: var(--surface-deep);
  box-shadow: 0 9px 25px #0002;
}
.guide-main {
  background-image: radial-gradient(circle, #d2bfad14 0.85px, transparent 1px);
  background-size: 15px 15px;
  padding: clamp(19px, 3cqw, 42px);
  display: flex;
  flex-direction: column;
  min-width: 0;
  border-top: 3px solid var(--accent-fill);
}
.guide-meta,
.guide-hint,
.guide-tasks button,
.guide-main .common,
.guide-main small,
.guide-still span {
  font-size: 13px;
}
.guide-meta {
  display: flex;
  align-items: center;
  gap: 11px;
  letter-spacing: 0.12em;
  color: var(--text-muted);
}
.guide-meta span {
  font-weight: 700;
  color: var(--accent);
}
.guide-meta i {
  display: block;
  width: 32px;
  height: 1px;
  background: var(--border);
}
.guide-main h2 {
  font: 600 clamp(21px, 2.55cqw, 32px)/1.45 var(--serif);
  margin: 11px 0 6px;
  text-wrap: balance;
}
.guide-hint {
  color: var(--text-muted);
  margin: 0 0 20px;
}
.guide-board button {
  text-align: left;
  line-height: 1.55;
  padding: 0;
  transition:
    background-color 0.16s,
    color 0.16s;
}
.guide-main button:not(.web-person):hover,
.guide-tasks button:hover {
  background-color: var(--surface-hover);
  color: var(--text);
}
.guide-main button[aria-pressed="true"]:not(.web-person) {
  color: #fff4ea;
  background-color: var(--accent-tint);
  box-shadow: inset 3px 0 var(--accent);
}
.guide-board button:focus-visible {
  z-index: 2;
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.guide-board em {
  font:
    600 12px/1.35 "Courier New",
    monospace;
  color: var(--accent);
}
.guide-main small {
  color: var(--text-muted);
}
.guide-main b {
  font-size: 15px;
}
.guide-reading {
  min-width: 0;
  background: var(--surface);
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--border);
}
.guide-still {
  position: relative;
  isolation: isolate;
  min-height: clamp(176px, 19cqw, 280px);
  flex: 1;
}
.guide-still img,
.guide-still:after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -1;
}
.guide-still:after {
  content: "";
  background: linear-gradient(0deg, #1e1918e6, transparent 48%);
}
.guide-still span {
  position: absolute;
  bottom: 14px;
  left: clamp(17px, 2.5cqw, 36px);
  color: #fff4eb;
  letter-spacing: 0.07em;
}
.guide-copy {
  padding: clamp(17px, 2.5cqw, 36px);
}
.guide-copy h3 {
  font: 600 clamp(19px, 2.05cqw, 26px)/1.5 var(--serif);
  margin: 0 0 10px;
}
.guide-copy p {
  font-size: 15px;
  line-height: 1.88;
  margin: 0 0 16px;
  overflow-wrap: anywhere;
}
.guide-tasks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 8px;
  border-top: 1px solid var(--border);
  padding-top: 12px;
}
.guide-tasks button {
  padding: 5px 7px;
  border: 1px solid var(--border);
  color: var(--text);
  background-color: var(--surface-deep);
}
.web,
.compare,
.chain,
.fork,
.outcomes {
  margin: auto 0;
}
.web {
  position: relative;
  display: grid;
  grid-template-columns: 36% 28% 36%;
  grid-template-rows: 1fr 0.46fr 1fr;
  grid-template-areas: "a . b" ". c ." "d . e";
  align-items: center;
  min-height: 292px;
}
.web svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: none;
  stroke: var(--border);
  stroke-width: 1.5;
}
.web .lit {
  stroke: var(--accent);
  stroke-dasharray: 4 4;
}
.web .web-person {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-self: center;
  gap: 6px;
  text-align: center;
  min-width: 92px;
}
.web-person:nth-of-type(1) {
  grid-area: c;
  position: absolute;
  inset: auto;
  align-self: center;
}
.web-person:nth-of-type(2) {
  grid-area: a;
}
.web-person:nth-of-type(3) {
  grid-area: b;
}
.web-person:nth-of-type(4) {
  grid-area: d;
}
.web-person:nth-of-type(5) {
  grid-area: e;
}
.web-person span {
  display: grid;
  background-color: var(--surface-deep);
  padding: 0 4px;
}
.web-person img,
.chain-step img {
  display: block;
  object-fit: cover;
  object-position: center 24%;
  border-radius: 50%;
  border: 1px solid #95877e;
}
.web-person img {
  width: clamp(54px, 6.3cqw, 80px);
  height: clamp(54px, 6.3cqw, 80px);
  outline: 3px solid var(--surface-deep);
}
.web-person:hover b,
.web-person[aria-pressed="true"] b {
  color: var(--accent);
}
.web-person[aria-pressed="true"] img {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-color: var(--accent);
}
.chain {
  position: relative;
  display: grid;
  gap: 5px;
}
.chain:before {
  content: "";
  position: absolute;
  left: 10px;
  top: 10%;
  bottom: 10%;
  border-left: 1px solid #94706a;
}
.chain .chain-step {
  display: grid;
  grid-template-columns: 21px auto 1fr auto;
  align-items: center;
  gap: 12px;
  position: relative;
  padding: 8px 12px 8px 0;
}
.guide-main .chain .chain-step[aria-pressed="true"] {
  box-shadow: none;
  background: linear-gradient(
    90deg,
    transparent 0 21px,
    var(--accent-tint) 21px
  );
}
.step-dot {
  justify-self: center;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--surface-deep);
  border: 1px solid var(--accent);
}
[aria-pressed="true"] .step-dot {
  background: var(--accent);
  box-shadow: 0 0 0 4px #cf918b27;
}
.chain b,
.chain small {
  display: block;
}
.pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  width: 100%;
  border-bottom: 1px solid var(--border);
  font-size: 14px;
}
.pair span {
  padding: 14px 12px;
  display: flex;
  align-items: center;
}
.pair span + span {
  border-left: 1px solid var(--border);
}
.pair.heads {
  font-size: 13px;
  color: var(--accent);
  font-weight: 700;
  background: var(--surface);
}
.pair.heads span {
  padding-block: 9px;
}
.pair[aria-pressed="true"] span:last-child:after {
  content: "›";
  color: var(--accent);
  margin-left: auto;
  padding-left: 5px;
}
.guide-main .common {
  display: block;
  color: var(--accent);
  padding: 8px 10px;
  text-align: center;
  border: 1px solid var(--border);
  background: var(--surface);
  width: 100%;
}
.paths {
  display: grid;
  gap: 4px;
  margin: 0 10px;
  padding: 12px 14px;
  border-inline: 1px solid var(--border);
  position: relative;
}
.paths button {
  display: grid;
  align-items: center;
  grid-template-columns: 24px 1fr auto;
  gap: 8px;
  position: relative;
  background-color: var(--surface);
  padding: 10px;
}
.paths button:before,
.paths button:after {
  content: "";
  position: absolute;
  top: 50%;
  width: 14px;
  height: 1px;
  background: var(--border);
}
.paths button:before {
  right: 100%;
}
.paths button:after {
  left: 100%;
}
.paths button[aria-pressed="true"]:before,
.paths button[aria-pressed="true"]:after {
  background: var(--accent);
}
.outcomes fieldset {
  padding: 0;
  margin: 18px 0;
  border: 0;
  min-width: 0;
}
.outcomes legend {
  font-size: 13px;
  color: var(--text-muted);
  padding: 0;
  margin: 0 0 6px;
}
.outcomes fieldset div {
  display: flex;
  gap: 5px;
}
.outcomes fieldset button {
  flex: 1;
  padding: 10px 0;
  text-align: center;
  background: var(--surface);
  font-size: 14px;
}
.outcomes fieldset button[aria-pressed="true"] {
  outline: 1px solid var(--accent);
}
@container (max-width:760px) {
  .guide-board {
    grid-template-columns: minmax(0, 1fr);
  }
  .guide-reading {
    border-left: 0;
    border-top: 1px solid var(--border);
  }
  .guide-main {
    padding: 19px;
  }
  .guide-still {
    min-height: 0;
    flex: none;
    aspect-ratio: 2.55;
  }
  .guide-hint {
    margin-bottom: 12px;
  }
  .guide-tasks button {
    min-height: 39px;
  }
  .web {
    min-height: 268px;
  }
  .web .web-person span {
    line-height: 1.4;
  }
  .chain .chain-step {
    gap: 8px;
  }
  .pair span {
    padding: 11px 10px;
  }
}
@container (max-width:420px) {
  .guide-main {
    padding: 16px 12px;
  }
  .guide-main small,
  .guide-tasks button,
  .pair.heads,
  .paths b {
    font-size: 12px;
  }
  .chain .chain-step {
    grid-template-columns: 21px auto 1fr;
    gap: 7px;
    padding-right: 6px;
  }
  .chain-step em {
    grid-column: 3;
    display: none;
  }
  .chain b,
  .pair,
  .outcomes fieldset button {
    font-size: 13px;
  }
  .paths {
    margin: 0 3px;
    padding: 10px 8px;
  }
  .paths button {
    padding: 10px 6px;
    gap: 4px;
    grid-template-columns: 20px auto 1fr;
  }
  .paths button small {
    text-align: right;
  }
  .paths button:before,
  .paths button:after {
    width: 8px;
  }
  .pair span {
    padding: 10px 7px;
  }
  .web-person span {
    max-width: 102px;
  }
}
@media print {
  .chapter-guide {
    display: none;
  }
}
</style>
