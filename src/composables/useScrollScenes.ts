import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type Ref,
} from "vue";

export function useScrollScenes(root: Ref<HTMLElement | undefined>) {
  const available = ref(false);
  const reduced = ref(false);
  const paused = ref(false);
  const enabled = computed(
    () => available.value && !reduced.value && !paused.value,
  );
  let scenes: HTMLElement[] = [];
  const active = new Set<HTMLElement>();
  let observer: IntersectionObserver | undefined;
  let preference: MediaQueryList | undefined;
  let frame = 0;

  function render() {
    frame = 0;
    if (!enabled.value) return;
    const height = window.innerHeight;
    for (const scene of active) {
      const box = scene.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (height - box.top) / (height + box.height)),
      );
      const reveal = Math.min(
        1,
        Math.max(0, (height - box.top) / (height * 0.75)),
      );
      scene.style.setProperty(
        "--card-y",
        `${((0.5 - progress) * 110).toFixed(2)}px`,
      );
      scene.style.setProperty(
        "--card-turn",
        `${((progress - 0.5) * 7).toFixed(2)}deg`,
      );
      scene.style.setProperty(
        "--copy-y",
        `${((1 - reveal) * 35).toFixed(2)}px`,
      );
      scene.style.setProperty(
        "--copy-opacity",
        (0.55 + reveal * 0.45).toFixed(3),
      );
    }
  }
  function schedule() {
    if (enabled.value && !frame) frame = requestAnimationFrame(render);
  }
  function syncPreference() {
    reduced.value = preference?.matches ?? false;
  }
  watch(enabled, (value) => {
    if (value) schedule();
    else {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      for (const scene of scenes) {
        for (const name of [
          "--card-y",
          "--card-turn",
          "--copy-y",
          "--copy-opacity",
        ])
          scene.style.removeProperty(name);
      }
    }
  });
  onMounted(() => {
    if (
      !root.value ||
      typeof window.matchMedia !== "function" ||
      typeof requestAnimationFrame !== "function"
    )
      return;
    scenes = [
      ...root.value.querySelectorAll<HTMLElement>("[data-scroll-scene]"),
    ];
    scenes.forEach((scene) => active.add(scene));
    preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    syncPreference();
    preference.addEventListener?.("change", syncPreference);
    available.value = true;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) active.add(entry.target as HTMLElement);
            else active.delete(entry.target as HTMLElement);
          }
          schedule();
        },
        { rootMargin: "150px 0px" },
      );
      scenes.forEach((scene) => observer?.observe(scene));
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    schedule();
  });
  onBeforeUnmount(() => {
    if (frame) cancelAnimationFrame(frame);
    observer?.disconnect();
    preference?.removeEventListener?.("change", syncPreference);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  });
  return {
    available,
    reduced,
    enabled,
    paused,
    toggle: () => {
      paused.value = !paused.value;
    },
  };
}
