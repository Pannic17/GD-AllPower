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
  const override = ref<boolean>();
  const enabled = computed(
    () => available.value && (override.value ?? !reduced.value),
  );
  const paused = computed(() => !enabled.value);
  let scenes: HTMLElement[] = [];
  const active = new Set<HTMLElement>();
  let observer: IntersectionObserver | undefined;
  let preference: MediaQueryList | undefined;
  let frame = 0;
  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  const properties = [
    "--card-x",
    "--card-y",
    "--card-turn",
    "--card-scale",
    "--copy-y",
    "--copy-opacity",
    "--scene-progress",
  ];

  function render() {
    frame = 0;
    if (!enabled.value) return;
    const height = Math.max(1, window.innerHeight);
    for (const scene of active) {
      const box = scene.getBoundingClientRect();
      const hero = scene.classList.contains("simone-cover");
      const direction = scene.classList.contains("scene-reverse") ? -1 : 1;
      const progress = hero
        ? clamp((height - box.top) / (height + box.height))
        : clamp((height * 0.95 - box.top) / (height * 0.65));
      const remaining = 1 - progress;
      const afterEntry = hero
        ? 0
        : clamp((height * 0.3 - box.top) / (height * 0.75));

      scene.style.setProperty("--scene-progress", progress.toFixed(3));
      scene.style.setProperty(
        "--card-x",
        `${(hero ? 0 : direction * remaining * 60).toFixed(2)}px`,
      );
      scene.style.setProperty(
        "--card-y",
        `${(hero ? -clamp(-box.top / height) * 24 : remaining * 100 - afterEntry * 18).toFixed(2)}px`,
      );
      scene.style.setProperty(
        "--card-turn",
        `${(hero ? -clamp(-box.top / height) * 1.5 : direction * remaining * 10 - direction * afterEntry).toFixed(2)}deg`,
      );
      scene.style.setProperty(
        "--card-scale",
        (hero ? 1 : 0.8 + progress * 0.2).toFixed(3),
      );
      scene.style.setProperty(
        "--copy-y",
        `${(hero ? 0 : remaining * 28).toFixed(2)}px`,
      );
      scene.style.setProperty(
        "--copy-opacity",
        (hero ? 1 : 0.65 + progress * 0.35).toFixed(3),
      );
    }
  }
  function schedule() {
    if (enabled.value && !frame) frame = requestAnimationFrame(render);
  }
  function syncPreference() {
    reduced.value = preference?.matches ?? false;
    override.value = undefined;
  }
  watch(enabled, (value) => {
    if (value) schedule();
    else {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      for (const scene of scenes)
        for (const name of properties) scene.style.removeProperty(name);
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
    document.addEventListener("scroll", schedule, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", schedule, { passive: true });
    schedule();
  });
  onBeforeUnmount(() => {
    if (frame) cancelAnimationFrame(frame);
    observer?.disconnect();
    preference?.removeEventListener?.("change", syncPreference);
    document.removeEventListener("scroll", schedule, true);
    window.removeEventListener("resize", schedule);
  });
  return {
    available,
    reduced,
    enabled,
    paused,
    toggle: () => {
      override.value = !enabled.value;
    },
  };
}
