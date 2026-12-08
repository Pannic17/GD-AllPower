import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type Ref,
} from "vue";

/** Enhances a normal document-flow timeline without taking ownership of scrolling. */
export function useEraTimeline(root: Ref<HTMLElement | undefined>) {
  const activeIndex = ref(0);
  const available = ref(false);
  const reduced = ref(false);
  const override = ref<boolean>();
  const enabled = computed(
    () => available.value && (override.value ?? !reduced.value),
  );
  let screens: HTMLElement[] = [];
  let exit: HTMLElement | null = null;
  let preference: MediaQueryList | undefined;
  let mounted = false;
  let frame = 0;
  const properties = ["--era-progress", "--era-drift"];
  const clamp = (value: number) => Math.min(1, Math.max(0, value));

  function clearMotion() {
    for (const screen of screens)
      for (const property of properties) screen.style.removeProperty(property);
  }

  function render() {
    frame = 0;
    if (!mounted || !screens.length) return;
    const height = Math.max(1, window.innerHeight);
    const readingPoint = height * 0.5;
    const boxes = screens.map((screen) => screen.getBoundingClientRect());
    const containingIndex = boxes.findIndex(
      (box) => box.top <= readingPoint && box.bottom > readingPoint,
    );
    if (containingIndex !== -1) activeIndex.value = containingIndex;
    else {
      let nearest = 0;
      let distance = Infinity;
      for (let index = 0; index < boxes.length; index++) {
        const box = boxes[index];
        const nextDistance = Math.min(
          Math.abs(box.top - readingPoint),
          Math.abs(box.bottom - readingPoint),
        );
        if (nextDistance < distance) {
          nearest = index;
          distance = nextDistance;
        }
      }
      activeIndex.value = nearest;
    }

    // Do not snap away from the section heading, or back from the following section.
    const inReadingRange =
      boxes[0].top <= height * 0.15 &&
      boxes[boxes.length - 1].bottom > readingPoint &&
      (!exit || exit.getBoundingClientRect().top > height * 0.15);
    document.documentElement.classList.toggle(
      "party-era-snap",
      enabled.value && inReadingRange,
    );
    if (!enabled.value) return;

    for (let index = 0; index < screens.length; index++) {
      const box = boxes[index];
      const progress = clamp((height * 0.95 - box.top) / (height * 0.75));
      const drift =
        Math.max(
          -1,
          Math.min(1, (readingPoint - box.top - box.height / 2) / height),
        ) * 18;
      screens[index].style.setProperty("--era-progress", progress.toFixed(3));
      screens[index].style.setProperty("--era-drift", `${drift.toFixed(2)}px`);
    }
  }

  function schedule() {
    // Active-era tracking also runs while motion is paused or reduced.
    if (mounted && typeof requestAnimationFrame === "function" && !frame)
      frame = requestAnimationFrame(render);
  }

  function syncMode() {
    if (!mounted) return;
    document.documentElement.classList.toggle(
      "party-era-static",
      !enabled.value,
    );
    if (!enabled.value) {
      document.documentElement.classList.remove("party-era-snap");
      clearMotion();
    }
    schedule();
  }

  function syncPreference() {
    reduced.value = preference?.matches ?? false;
    override.value = undefined;
  }

  watch(enabled, syncMode, { flush: "sync" });

  onMounted(() => {
    if (!root.value) return;
    screens = [
      ...root.value.querySelectorAll<HTMLElement>("[data-era-screen]"),
    ];
    exit = root.value.querySelector<HTMLElement>("[data-era-exit]");
    mounted = true;
    if (typeof window.matchMedia === "function") {
      preference = window.matchMedia("(prefers-reduced-motion: reduce)");
      syncPreference();
      preference.addEventListener?.("change", syncPreference);
    }
    available.value =
      screens.length > 0 &&
      typeof requestAnimationFrame === "function" &&
      Boolean(preference);
    document.addEventListener("scroll", schedule, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", schedule, { passive: true });
    syncMode();
  });

  onBeforeUnmount(() => {
    mounted = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    preference?.removeEventListener?.("change", syncPreference);
    document.removeEventListener("scroll", schedule, true);
    window.removeEventListener("resize", schedule);
    document.documentElement.classList.remove(
      "party-era-snap",
      "party-era-static",
    );
    clearMotion();
  });

  return {
    activeIndex,
    available,
    enabled,
    reduced,
    toggle: () => {
      override.value = !enabled.value;
    },
    goTo: (index: number) => {
      if (!Number.isFinite(index) || !screens.length) return;
      const target =
        screens[Math.max(0, Math.min(screens.length - 1, Math.trunc(index)))];
      target.scrollIntoView({
        block: "start",
        behavior: enabled.value ? "smooth" : "instant",
      });
    },
  };
}
