import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
export type DetailKind = "mission" | "character" | "history";
export function useDetail() {
  const route = useRoute();
  const router = useRouter();
  const selected = computed(() =>
    (["mission", "character", "history"] as const)
      .map((kind) => ({ kind, id: String(route.query[kind] || "") }))
      .find((item) => item.id),
  );
  function open(kind: DetailKind, id: string) {
    const { mission: _m, character: _c, history: _h, ...query } = route.query;
    void router.push({
      path: route.path,
      hash: route.hash,
      query: { ...query, [kind]: id },
    });
  }
  function close() {
    const { mission: _m, character: _c, history: _h, ...query } = route.query;
    void router.replace({ path: route.path, hash: route.hash, query });
  }
  return { selected, open, close };
}
