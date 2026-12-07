import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
export function useQueryField(key: string, fallback = "") {
  const route = useRoute();
  const router = useRouter();
  return computed({
    get: () => String(route.query[key] || fallback),
    set: (value) => {
      void router.replace({
        path: route.path,
        hash: route.hash,
        query: { ...route.query, [key]: value || undefined },
      });
    },
  });
}
