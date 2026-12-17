import { shallowRef } from "vue";
import type { ConceptArt } from "../types/city";
import { conceptGallery } from "../data/gallery";

const gallery = shallowRef<readonly ConceptArt[]>(conceptGallery);
const selected = shallowRef<ConceptArt>();
export function useConceptGallery() {
  function open(
    art: ConceptArt,
    items: readonly ConceptArt[] = conceptGallery,
  ) {
    gallery.value = items;
    selected.value = art;
  }
  function close() {
    selected.value = undefined;
  }
  function move(step: number) {
    const items = gallery.value;
    const current = items.findIndex((art) => art.id === selected.value?.id);
    selected.value = items[(current + step + items.length) % items.length];
  }
  return { selected, gallery, open, close, move };
}
