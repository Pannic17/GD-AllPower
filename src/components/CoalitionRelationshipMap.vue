<script setup lang="ts">
import { coalition } from "../data/rainbow-coalition";

defineProps<{ modelValue: string }>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const nodes = coalition.groups.map((group, index) => {
  const angle = (index / coalition.groups.length) * Math.PI * 2;
  return {
    ...group,
    x: 600 + Math.sin(angle) * 425,
    y: 385 - Math.cos(angle) * 300,
  };
});
</script>

<template>
  <figure
    class="coalition-relationship-map"
    aria-labelledby="coalition-map-title"
  >
    <header class="coalition-map-heading">
      <div>
        <p class="place-kicker">THE COALITION / A NETWORK OF SOLIDARITY</p>
        <h3 id="coalition-map-title">一张桌子，八种力量。</h3>
      </div>
      <p>选择节点，阅读下方的诉求与分歧。</p>
    </header>
    <div class="coalition-map-canvas">
      <svg
        class="coalition-map-lines"
        viewBox="0 0 1200 770"
        aria-hidden="true"
      >
        <line
          v-for="node in nodes"
          :key="node.id"
          :data-coalition-connection="node.id"
          :class="{ 'is-selected': modelValue === node.id }"
          :style="{ '--bloc-color': node.color }"
          x1="600"
          y1="385"
          :x2="node.x"
          :y2="node.y"
          vector-effect="non-scaling-stroke"
        />
      </svg>
      <div class="coalition-map-centre">
        <span class="coalition-map-monogram" aria-hidden="true">UPF</span>
        <strong>{{ coalition.identity.name }}</strong>
        <span class="coalition-map-english">Rainbow Coalition</span>
        <span class="coalition-map-formal">{{
          coalition.identity.formalName
        }}</span>
        <small>共同协商 · 各自自主</small>
      </div>
      <div class="coalition-map-nodes" aria-label="选择联盟社会基础">
        <button
          v-for="node in nodes"
          :key="node.id"
          type="button"
          :data-coalition-group="node.id"
          :style="{
            '--bloc-color': node.color,
            '--node-x': `${(node.x / 1200) * 100}%`,
            '--node-y': `${(node.y / 770) * 100}%`,
          }"
          :aria-pressed="modelValue === node.id"
          aria-controls="coalition-group-detail"
          @click="emit('update:modelValue', node.id)"
        >
          <span class="coalition-map-node-dot" aria-hidden="true"></span>
          <strong>{{ node.name }}</strong>
          <small>{{ node.english }}</small>
        </button>
      </div>
    </div>
    <figcaption>
      <span class="coalition-map-key"><i aria-hidden="true"></i>协作联系</span>
      <span
        >连线表示协作，不代表隶属或固定席位。此图为游戏中的扩展网络，非1969年历史联盟的正式组织结构。</span
      >
    </figcaption>
  </figure>
</template>

<style scoped>
.coalition-relationship-map {
  margin: 0;
  padding: clamp(18px, 2.5vw, 36px);
  border: 1px solid var(--border);
  background: var(--surface-deep);
  container-type: inline-size;
}
.coalition-map-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 18px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--border-soft);
}
.coalition-map-heading .place-kicker {
  margin: 0 0 8px;
  font-size: 9px;
}
.coalition-map-heading h3 {
  margin: 0;
}
.coalition-map-heading > p {
  margin: 0;
  color: var(--muted);
  font-size: 11px;
}
.coalition-map-canvas {
  position: relative;
  aspect-ratio: 1200 / 770;
  margin: 20px 0;
}
.coalition-map-lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.coalition-map-lines line {
  stroke: var(--bloc-color);
  stroke-width: 1.5;
  opacity: 0.4;
  transition:
    opacity 200ms ease,
    stroke-width 200ms ease;
}
.coalition-map-lines line.is-selected {
  stroke-width: 3;
  opacity: 1;
}
.coalition-map-centre {
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
  width: 25%;
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border: 2px solid var(--accent-fill);
  border-radius: 50%;
  background: var(--page);
  text-align: center;
}
.coalition-map-monogram {
  color: var(--accent);
  font:
    700 clamp(13px, 2cqi, 23px)/1 Impact,
    sans-serif;
  letter-spacing: 0.12em;
}
.coalition-map-centre strong {
  font: 800 clamp(21px, 2.8cqi, 34px)/1.4 var(--sans);
}
.coalition-map-english {
  font-size: clamp(10px, 1.3cqi, 15px);
}
.coalition-map-formal {
  font-size: clamp(11px, 1.4cqi, 16px);
  color: var(--muted);
}
.coalition-map-centre small {
  padding-top: 6px;
  font-size: clamp(9px, 1cqi, 11px);
  color: var(--accent);
}
.coalition-map-nodes button {
  position: absolute;
  top: var(--node-y);
  left: var(--node-x);
  translate: -50% -50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 24%;
  min-height: 106px;
  padding: 14px 12px;
  border: 1px solid var(--bloc-color);
  border-radius: 9px;
  background: var(--page);
  color: var(--text);
  font-family: var(--sans);
  text-align: center;
  cursor: pointer;
  transition:
    box-shadow 180ms ease,
    background-color 180ms ease;
}
.coalition-map-nodes strong {
  font-size: clamp(12px, 1.7cqi, 19px);
  line-height: 1.6;
  text-wrap: balance;
}
.coalition-map-nodes small {
  color: var(--muted);
  font-size: clamp(9px, 1.05cqi, 12px);
  line-height: 1.6;
}
.coalition-map-node-dot {
  position: absolute;
  top: 9px;
  right: 10px;
  width: 5px;
  height: 5px;
  background: var(--bloc-color);
  border-radius: 50%;
  opacity: 0;
}
.coalition-map-nodes button[aria-pressed="true"] {
  box-shadow:
    inset 0 0 0 1px var(--bloc-color),
    0 0 0 4px var(--surface);
}
.coalition-map-nodes button[aria-pressed="true"] .coalition-map-node-dot {
  opacity: 1;
}
.coalition-map-nodes button:is(:hover, :focus-visible) {
  background: var(--surface-raised);
  outline: 2px solid var(--bloc-color);
  outline-offset: 4px;
}
.coalition-relationship-map figcaption {
  display: flex;
  align-items: baseline;
  gap: 12px 22px;
  padding-top: 20px;
  border-top: 1px solid var(--border-soft);
  font-size: 10px;
  line-height: 1.8;
  color: var(--muted);
}
.coalition-map-key {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  flex-shrink: 0;
}
.coalition-map-key i {
  width: 26px;
  height: 1px;
  background: var(--muted);
}
@container (max-width: 790px) {
  .coalition-map-canvas {
    aspect-ratio: auto;
    padding: 15px 0 5px;
  }
  .coalition-map-lines {
    display: none;
  }
  .coalition-map-centre {
    position: relative;
    top: auto;
    left: auto;
    translate: none;
    width: 210px;
    margin: 0 auto 34px;
  }
  .coalition-map-monogram {
    font-size: 18px;
  }
  .coalition-map-centre strong {
    font-size: 26px;
  }
  .coalition-map-english,
  .coalition-map-formal {
    font-size: 12px;
  }
  .coalition-map-nodes {
    position: relative;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 34px;
  }
  .coalition-map-nodes::before {
    content: "";
    position: absolute;
    top: -34px;
    bottom: 60px;
    left: 50%;
    width: 1px;
    background: var(--border);
  }
  .coalition-map-nodes button {
    position: relative;
    top: auto;
    left: auto;
    translate: none;
    width: 100%;
    min-height: 120px;
  }
  .coalition-map-nodes button::before {
    content: "";
    position: absolute;
    top: 50%;
    width: 17px;
    height: 1px;
    background: var(--bloc-color);
    opacity: 0.55;
  }
  .coalition-map-nodes button:nth-child(odd)::before {
    right: -18px;
  }
  .coalition-map-nodes button:nth-child(even)::before {
    left: -18px;
  }
  .coalition-map-nodes button[aria-pressed="true"]::before {
    height: 2px;
    opacity: 1;
  }
  .coalition-map-nodes strong {
    font-size: 14px;
  }
  .coalition-map-nodes small {
    font-size: 10px;
  }
}
@container (max-width: 450px) {
  .coalition-map-heading,
  .coalition-relationship-map figcaption {
    display: block;
  }
  .coalition-map-heading > p {
    margin-top: 12px;
  }
  .coalition-map-key {
    display: flex;
    margin-bottom: 8px;
  }
  .coalition-map-nodes {
    grid-template-columns: minmax(0, 1fr);
    margin-left: 12px;
    padding-left: 24px;
    gap: 14px;
  }
  .coalition-map-nodes::before {
    left: 0;
    top: -17px;
    bottom: 54px;
  }
  .coalition-map-nodes::after {
    content: "";
    position: absolute;
    top: -17px;
    left: 0;
    right: calc(50% + 6px);
    height: 1px;
    background: var(--border);
  }
  .coalition-map-centre::after {
    content: "";
    position: absolute;
    top: 100%;
    left: 50%;
    height: 18px;
    width: 1px;
    background: var(--border);
  }
  .coalition-map-nodes button {
    min-height: 106px;
    padding: 17px 12px;
  }
  .coalition-map-nodes button:nth-child(n)::before {
    left: -25px;
    right: auto;
    width: 24px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .coalition-map-lines line,
  .coalition-map-nodes button {
    transition: none;
  }
}
@media print {
  .coalition-relationship-map {
    break-inside: avoid;
    background: white;
  }
  .coalition-map-nodes button,
  .coalition-map-centre {
    background: white;
    color: #222;
  }
}
</style>
