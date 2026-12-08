import { afterEach, describe, expect, it, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { defineComponent, ref } from "vue";
import { useScrollScenes } from "../src/composables/useScrollScenes";

let wrapper: VueWrapper | undefined;
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("scroll scene rendering", () => {
  it("renders the first frame and unfolds cards when a nested scroller moves them into view", async () => {
    const pending = new Map<number, FrameRequestCallback>();
    let serial = 0;
    vi.stubGlobal("innerHeight", 1000);
    vi.stubGlobal("IntersectionObserver", undefined);
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn((callback: FrameRequestCallback) => {
        const id = ++serial;
        pending.set(id, callback);
        return id;
      }),
    );
    vi.stubGlobal(
      "cancelAnimationFrame",
      vi.fn((id: number) => pending.delete(id)),
    );
    function paint() {
      const callbacks = [...pending.values()];
      pending.clear();
      callbacks.forEach((callback) => callback(0));
    }
    const Harness = defineComponent({
      setup() {
        const root = ref<HTMLElement>();
        useScrollScenes(root);
        return { root };
      },
      template: `<div ref="root"><header class="simone-cover" data-scroll-scene></header><div class="nested-scroll"><section class="life-scene" data-scroll-scene></section><section class="life-scene scene-reverse" data-scroll-scene></section></div></div>`,
    });
    wrapper = mount(Harness, { attachTo: document.body });
    await flushPromises();
    let top = 940;
    const hero = wrapper.find("header").element as HTMLElement;
    const cards = wrapper
      .findAll(".life-scene")
      .map((node) => node.element as HTMLElement);
    vi.spyOn(hero, "getBoundingClientRect").mockImplementation(
      () => new DOMRect(0, 100, 900, 700),
    );
    for (const card of cards)
      vi.spyOn(card, "getBoundingClientRect").mockImplementation(
        () => new DOMRect(0, top, 900, 580),
      );

    expect(pending.size).toBeGreaterThan(0);
    paint();
    expect(hero.style.getPropertyValue("--card-scale")).toBe("1.000");
    const initialScale = Number(
      cards[0].style.getPropertyValue("--card-scale"),
    );
    const initialY = parseFloat(cards[0].style.getPropertyValue("--card-y"));
    expect(initialScale).toBeLessThan(0.85);
    expect(initialY).toBeGreaterThan(80);
    expect(
      parseFloat(cards[0].style.getPropertyValue("--card-x")),
    ).toBeGreaterThan(40);
    expect(
      parseFloat(cards[1].style.getPropertyValue("--card-x")),
    ).toBeLessThan(-40);

    top = 240;
    wrapper
      .find(".nested-scroll")
      .element.dispatchEvent(new Event("scroll", { bubbles: false }));
    expect(pending.size).toBeGreaterThan(0);
    paint();
    expect(
      Number(cards[0].style.getPropertyValue("--card-scale")),
    ).toBeGreaterThan(initialScale);
    expect(cards[0].style.getPropertyValue("--card-scale")).toBe("1.000");
    expect(
      parseFloat(cards[0].style.getPropertyValue("--card-y")),
    ).toBeLessThan(initialY - 70);
    expect(cards[0].style.getPropertyValue("--scene-progress")).toBe("1.000");
    expect(parseFloat(cards[0].style.getPropertyValue("--card-x"))).toBe(0);

    top = 900;
    document.dispatchEvent(new Event("scroll"));
    expect(pending.size).toBeGreaterThan(0);
    wrapper.unmount();
    wrapper = undefined;
    expect(pending.size).toBe(0);
    document.dispatchEvent(new Event("scroll"));
    expect(pending.size).toBe(0);
  });
});
