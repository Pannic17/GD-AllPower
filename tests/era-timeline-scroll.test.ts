import { afterEach, describe, expect, it, vi } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, ref } from "vue";
import { useEraTimeline } from "../src/composables/useEraTimeline";

let wrapper: VueWrapper | undefined;
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function mountTimeline(reduced = false) {
  const pending = new Map<number, FrameRequestCallback>();
  let serial = 0;
  const preferenceListeners = new Set<() => void>();
  const preference = {
    matches: reduced,
    addEventListener: vi.fn((_event: string, listener: () => void) => {
      preferenceListeners.add(listener);
    }),
    removeEventListener: vi.fn((_event: string, listener: () => void) => {
      preferenceListeners.delete(listener);
    }),
  };
  vi.stubGlobal("innerHeight", 1000);
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => preference),
  );
  const requestFrame = vi.fn((callback: FrameRequestCallback) => {
    const id = ++serial;
    pending.set(id, callback);
    return id;
  });
  vi.stubGlobal("requestAnimationFrame", requestFrame);
  vi.stubGlobal(
    "cancelAnimationFrame",
    vi.fn((id: number) => pending.delete(id)),
  );
  let timeline: ReturnType<typeof useEraTimeline> | undefined;
  const Harness = defineComponent({
    setup() {
      const root = ref<HTMLElement>();
      timeline = useEraTimeline(root);
      return { root };
    },
    template: `<section ref="root"><header>Leadership</header><div class="nested-scroll"><article v-for="era in 7" :key="era" data-era-screen><h3>Era {{ era }}</h3></article></div><footer data-era-exit>Next section</footer></section>`,
  });
  wrapper = mount(Harness, { attachTo: document.body });
  const screens = wrapper
    .findAll("[data-era-screen]")
    .map((node) => node.element as HTMLElement);
  const navigation = screens.map((screen) => {
    const scroll = vi.fn();
    Object.defineProperty(screen, "scrollIntoView", {
      configurable: true,
      value: scroll,
    });
    return scroll;
  });
  let offset = 0;
  let exitTop: number | undefined;
  screens.forEach((screen, index) => {
    vi.spyOn(screen, "getBoundingClientRect").mockImplementation(
      () => new DOMRect(0, index * 1000 - offset, 900, 1000),
    );
  });
  vi.spyOn(
    wrapper.find("[data-era-exit]").element,
    "getBoundingClientRect",
  ).mockImplementation(
    () => new DOMRect(0, exitTop ?? 7000 - offset, 900, 100),
  );

  return {
    timeline: timeline!,
    screens,
    navigation,
    preference,
    preferenceListeners,
    pending,
    requestFrame,
    setOffset: (value: number) => {
      offset = value;
    },
    setExitTop: (value: number) => {
      exitTop = value;
    },
    paint: () => {
      const callbacks = [...pending.values()];
      pending.clear();
      callbacks.forEach((callback) => callback(0));
    },
    changePreference: (value: boolean) => {
      preference.matches = value;
      for (const listener of preferenceListeners) listener();
    },
  };
}

describe("document-flow era timeline", () => {
  it("captures nested scroll, batches events, and follows the era at the reading point", () => {
    const addListener = vi.spyOn(document, "addEventListener");
    const context = mountTimeline();
    expect(addListener).toHaveBeenCalledWith("scroll", expect.any(Function), {
      capture: true,
      passive: true,
    });
    context.paint();
    expect(context.timeline.activeIndex.value).toBe(0);
    expect(context.timeline.enabled.value).toBe(true);
    const initialProgress = Number(
      context.screens[1].style.getPropertyValue("--era-progress"),
    );
    const initialDrift = parseFloat(
      context.screens[1].style.getPropertyValue("--era-drift"),
    );
    const initialFrames = context.requestFrame.mock.calls.length;

    context.setOffset(1000);
    wrapper!
      .find(".nested-scroll")
      .element.dispatchEvent(new Event("scroll", { bubbles: false }));
    document.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("resize"));
    expect(context.pending.size).toBe(1);
    expect(context.requestFrame.mock.calls.length).toBe(initialFrames + 1);
    context.paint();

    expect(context.timeline.activeIndex.value).toBe(1);
    expect(
      Number(context.screens[1].style.getPropertyValue("--era-progress")),
    ).toBeGreaterThan(initialProgress);
    expect(
      parseFloat(context.screens[1].style.getPropertyValue("--era-drift")),
    ).toBeGreaterThan(initialDrift);
    for (const screen of context.screens) {
      const progress = Number(screen.style.getPropertyValue("--era-progress"));
      expect(progress).toBeGreaterThanOrEqual(0);
      expect(progress).toBeLessThanOrEqual(1);
      expect(
        Math.abs(parseFloat(screen.style.getPropertyValue("--era-drift"))),
      ).toBeLessThanOrEqual(18);
    }
    expect(
      context.navigation.every((scroll) => scroll.mock.calls.length === 0),
    ).toBe(true);
    expect(wrapper!.findAll("[data-era-screen]")).toHaveLength(7);
  });

  it("limits viewport snap to the era reading region and releases the final panel", () => {
    const context = mountTimeline();
    context.setOffset(-400);
    context.paint();
    expect(document.documentElement.classList.contains("party-era-snap")).toBe(
      false,
    );

    context.setOffset(0);
    document.dispatchEvent(new Event("scroll"));
    context.paint();
    expect(document.documentElement.classList.contains("party-era-snap")).toBe(
      true,
    );

    context.setOffset(6000);
    document.dispatchEvent(new Event("scroll"));
    context.paint();
    expect(context.timeline.activeIndex.value).toBe(6);
    expect(document.documentElement.classList.contains("party-era-snap")).toBe(
      true,
    );

    context.setOffset(6600);
    document.dispatchEvent(new Event("scroll"));
    context.paint();
    expect(document.documentElement.classList.contains("party-era-snap")).toBe(
      false,
    );
    expect(
      context.navigation.every((scroll) => scroll.mock.calls.length === 0),
    ).toBe(true);

    context.setOffset(6000);
    context.setExitTop(100);
    document.dispatchEvent(new Event("scroll"));
    context.paint();
    expect(document.documentElement.classList.contains("party-era-snap")).toBe(
      false,
    );
  });

  it("starts reduced motion in a complete static state and permits an explicit override", () => {
    const context = mountTimeline(true);
    context.paint();
    expect(context.timeline.available.value).toBe(true);
    expect(context.timeline.reduced.value).toBe(true);
    expect(context.timeline.enabled.value).toBe(false);
    expect(
      document.documentElement.classList.contains("party-era-static"),
    ).toBe(true);
    expect(document.documentElement.classList.contains("party-era-snap")).toBe(
      false,
    );
    expect(context.screens.every((screen) => screen.style.length === 0)).toBe(
      true,
    );
    expect(wrapper!.findAll("[data-era-screen]")).toHaveLength(7);

    context.setOffset(2000);
    document.dispatchEvent(new Event("scroll"));
    context.paint();
    expect(context.timeline.activeIndex.value).toBe(2);
    expect(context.screens[2].style.getPropertyValue("--era-progress")).toBe(
      "",
    );
    context.timeline.toggle();
    context.paint();
    expect(context.timeline.enabled.value).toBe(true);
    expect(
      document.documentElement.classList.contains("party-era-static"),
    ).toBe(false);
    expect(
      context.screens[2].style.getPropertyValue("--era-progress"),
    ).not.toBe("");

    context.timeline.toggle();
    expect(context.timeline.enabled.value).toBe(false);
    expect(document.documentElement.classList.contains("party-era-snap")).toBe(
      false,
    );
    expect(context.screens.every((screen) => screen.style.length === 0)).toBe(
      true,
    );
    context.changePreference(false);
    context.paint();
    expect(context.timeline.enabled.value).toBe(true);
    context.changePreference(true);
    expect(context.timeline.enabled.value).toBe(false);
    wrapper!.unmount();
    wrapper = undefined;
    expect(
      document.documentElement.classList.contains("party-era-static"),
    ).toBe(false);
  });

  it("navigates only on request, clamps target indices, and uses instant scrolling when paused", () => {
    const context = mountTimeline();
    context.paint();
    context.timeline.goTo(3);
    expect(context.navigation[3]).toHaveBeenCalledWith({
      block: "start",
      behavior: "smooth",
    });
    expect(context.timeline.activeIndex.value).toBe(0);
    context.timeline.goTo(-20);
    context.timeline.goTo(200);
    expect(context.navigation[0]).toHaveBeenCalledOnce();
    expect(context.navigation[6]).toHaveBeenCalledOnce();
    context.timeline.goTo(Number.NaN);
    context.timeline.goTo(Infinity);
    expect(
      context.navigation.reduce(
        (count, scroll) => count + scroll.mock.calls.length,
        0,
      ),
    ).toBe(3);

    context.timeline.toggle();
    context.timeline.goTo(2);
    expect(context.navigation[2]).toHaveBeenCalledWith({
      block: "start",
      behavior: "instant",
    });
  });

  it("removes global state, motion styles, queued frames, and every listener on unmount", () => {
    const removeDocument = vi.spyOn(document, "removeEventListener");
    const removeWindow = vi.spyOn(window, "removeEventListener");
    const context = mountTimeline();
    context.paint();
    expect(document.documentElement.classList.contains("party-era-snap")).toBe(
      true,
    );
    expect(
      context.screens[0].style.getPropertyValue("--era-progress"),
    ).not.toBe("");
    document.dispatchEvent(new Event("scroll"));
    expect(context.pending.size).toBe(1);
    wrapper!.unmount();
    wrapper = undefined;
    expect(context.pending.size).toBe(0);
    expect(document.documentElement.classList.contains("party-era-snap")).toBe(
      false,
    );
    expect(
      document.documentElement.classList.contains("party-era-static"),
    ).toBe(false);
    expect(context.screens.every((screen) => screen.style.length === 0)).toBe(
      true,
    );
    expect(context.preferenceListeners.size).toBe(0);
    expect(context.preference.removeEventListener).toHaveBeenCalledWith(
      "change",
      expect.any(Function),
    );
    expect(removeDocument).toHaveBeenCalledWith(
      "scroll",
      expect.any(Function),
      true,
    );
    expect(removeWindow).toHaveBeenCalledWith("resize", expect.any(Function));
    document.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("resize"));
    context.changePreference(false);
    expect(context.pending.size).toBe(0);
  });
});
