<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { conceptGallery } from "../data/gallery";
import { assetUrl } from "../data/archive";
import { useConceptGallery } from "../composables/useConceptGallery";
const { selected, close, move } = useConceptGallery();
const dialog = ref<HTMLDialogElement>();
const route = useRoute();
const index = computed(
  () => conceptGallery.findIndex((a) => a.id === selected.value?.id) + 1,
);
watch(
  selected,
  async (art) => {
    await nextTick();
    if (art && !dialog.value?.open) dialog.value?.showModal();
    if (!art && dialog.value?.open) dialog.value.close();
  },
  { flush: "post" },
);
watch(() => route.path, close);
function backdrop(event: MouseEvent) {
  if (event.target === dialog.value) close();
}
</script>
<template>
  <dialog
    ref="dialog"
    class="concept-lightbox"
    aria-labelledby="concept-title"
    @cancel.prevent="close"
    @click="backdrop"
    @keydown.left.prevent="move(-1)"
    @keydown.right.prevent="move(1)"
  >
    <template v-if="selected"
      ><header class="concept-lightbox-toolbar">
        <div>
          <p>ALL POWER / CONCEPT GALLERY</p>
          <h2 id="concept-title">{{ selected.title }}</h2>
        </div>
        <button aria-label="关闭概念图" autofocus @click="close">关闭 ×</button>
      </header>
      <img
        class="concept-full-image"
        :src="assetUrl(selected.src)"
        :alt="selected.alt"
        width="1672"
        height="941"
      />
      <footer class="concept-lightbox-footer">
        <button aria-label="上一张概念图" @click="move(-1)">← 上一张</button>
        <div>
          <span
            >{{ String(index).padStart(2, "0") }} /
            {{ String(conceptGallery.length).padStart(2, "0") }}</span
          >
          <p>{{ selected.year }} · {{ selected.caption }}</p>
          <small>原创生成的虚构场景概念，不是历史照片或定稿关卡。</small>
        </div>
        <button aria-label="下一张概念图" @click="move(1)">下一张 →</button>
      </footer></template
    >
  </dialog>
</template>
