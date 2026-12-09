import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import SidebarNavigation from "../src/components/SidebarNavigation.vue";
import { createArchiveRouter } from "../src/router";

let wrapper: VueWrapper | undefined;
beforeAll(() => {
  window.scrollTo = vi.fn();
});
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});
async function open(path: string) {
  const router = createArchiveRouter(createMemoryHistory());
  await router.push(path);
  await router.isReady();
  wrapper = mount(SidebarNavigation, {
    global: { plugins: [router] },
    attachTo: document.body,
  });
  await flushPromises();
  return { app: wrapper, router };
}

describe("grouped archive navigation", () => {
  it("groups all seventeen destinations and keeps chapter and finale routes in their parent sections", async () => {
    const { app, router } = await open("/chapters/act-2");
    expect(
      app.find(".nav-item.active").attributes("data-navigation-item"),
    ).toBe("D1");
    expect(
      app
        .findAll("[data-navigation-group]")
        .map((e) => e.attributes("data-navigation-group")),
    ).toEqual(["A", "B", "C", "D", "E", "F"]);
    const gameplay = app.find('[data-navigation-group="F"]');
    expect(gameplay.text()).toContain("F玩法介绍");
    expect(gameplay.attributes("aria-disabled")).toBeUndefined();
    expect(gameplay.findAll("a")).toHaveLength(2);
    expect(
      app
        .findAll("[data-navigation-item]")
        .map((e) => e.attributes("data-navigation-item")),
    ).toEqual([
      "A1",
      "A2",
      "A3",
      "A4",
      "B1",
      "B2",
      "C1",
      "C2",
      "C3",
      "D1",
      "D2",
      "D3",
      "D4",
      "E1",
      "E2",
      "F1",
      "F2",
    ]);
    expect(app.findAll(".chapter-number").map((e) => e.text())).toEqual([
      "0",
      "I",
      "II",
      "III",
      "IV",
      "V",
      "VI",
      "VII",
      "E",
    ]);
    await router.push("/routes/r5");
    await flushPromises();
    expect(
      app.find(".nav-item.active").attributes("data-navigation-item"),
    ).toBe("D3");
    await router.push(
      "/characters/simone-carter?relationQ=Vivian#relationships",
    );
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/protagonist");
    expect(router.currentRoute.value.query.relationQ).toBe("Vivian");
    expect(router.currentRoute.value.hash).toBe("#relationships");
    expect(
      app.find(".nav-item.active").attributes("data-navigation-item"),
    ).toBe("B1");
    await router.push("/characters#protagonist");
    expect(router.currentRoute.value.path).toBe("/protagonist");
    await router.push(
      "/rainbow-coalition?community=white-workers#coalition-communities",
    );
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/rainbow-coalition");
    expect(router.currentRoute.value.query.community).toBe("white-workers");
    expect(router.currentRoute.value.hash).toBe("#coalition-communities");
    expect(
      app.find(".nav-item.active").attributes("data-navigation-item"),
    ).toBe("C3");
    expect(app.find('.nav-item[data-navigation-item="C3"]').text()).toBe(
      "C3彩虹联盟",
    );
    expect(document.title).toBe("彩虹联盟 | ALL POWER V5.0");
    expect(app.find(".mobile-current-section").text()).toContain(
      "C3 · 彩虹联盟",
    );
  });

  it("closes the mobile menu on Escape and navigation and reopens the current group", async () => {
    const { app, router } = await open("/city");
    const button = app.find(".mobile-navigation-toggle");
    expect(button.attributes("aria-expanded")).toBe("false");
    await button.trigger("click");
    expect(app.find("#nav").classes()).toContain("mobile-open");
    await app.find("#nav").trigger("keydown", { key: "Escape" });
    expect(button.attributes("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button.element);
    const group = app.find('[data-navigation-group="B"]');
    (group.element as HTMLDetailsElement).open = false;
    await group.trigger("toggle");
    await button.trigger("click");
    await router.push("/protagonist");
    await flushPromises();
    expect(button.attributes("aria-expanded")).toBe("false");
    expect((group.element as HTMLDetailsElement).open).toBe(true);
  });
});
