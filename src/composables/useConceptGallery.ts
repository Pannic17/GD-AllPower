import { shallowRef } from "vue";
import type { ConceptArt } from "../types/city";
import { conceptGallery } from "../data/gallery";

const selected = shallowRef<ConceptArt>();
export function useConceptGallery() {
  function open(art: ConceptArt) {
    selected.value = art;
  }
  function close() {
    selected.value = undefined;
  }
  function move(step: number) {
    const current = conceptGallery.findIndex(
      (art) => art.id === selected.value?.id,
    );
    selected.value =
      conceptGallery[
        (current + step + conceptGallery.length) % conceptGallery.length
      ];
  }
  return { selected, open, close, move };
}
