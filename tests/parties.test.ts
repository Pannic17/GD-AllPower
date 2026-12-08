import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { party } from "../src/data/parties";
import { peopleData } from "../src/data/people";
import { useConceptGallery } from "../src/composables/useConceptGallery";
let wrapper: VueWrapper | undefined;
beforeAll(() => {
  window.scrollTo = vi.fn();
  HTMLElement.prototype.scrollIntoView = vi.fn();
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
});
afterEach(() => {
  useConceptGallery().close();
  wrapper?.unmount();
  wrapper = undefined;
  vi.unstubAllGlobals();
});
async function open(path: string) {
  const router = createArchiveRouter(createMemoryHistory());
  await router.push(path);
  await router.isReady();
  wrapper = mount(App, {
    global: { plugins: [router] },
    attachTo: document.body,
  });
  await flushPromises();
  return { app: wrapper, router };
}
describe("party introduction and family classification", () => {
  it("separates family from independent movements in both character and relation filters", async () => {
    const { app, router } = await open("/characters?faction=family");
    expect(app.findAll(".person-card")).toHaveLength(3);
    expect(
      peopleData.characters
        .filter((c) => c.factionId === "family")
        .map((c) => c.id),
    ).toEqual(["C14", "C15", "C16"]);
    await router.push("/characters?faction=movements");
    await flushPromises();
    expect(app.findAll(".person-card")).toHaveLength(9);
    expect(app.find("main").text()).toContain("社会与关联组织");
    await router.push("/characters/audrey-dawson#relationships");
    await flushPromises();
    expect(
      app
        .find('select[aria-label="筛选关联人物派系"] option[value="family"]')
        .exists(),
    ).toBe(true);
    expect(
      app
        .find('select[aria-label="筛选关联人物派系"] option[value="movements"]')
        .exists(),
    ).toBe(true);
  });
  it("places the party before the other factions introduction with explicit historical boundaries", async () => {
    const { app } = await open("/parties");
    expect(
      app
        .findAll("#nav .nav-item")
        .slice(6, 8)
        .map((a) => a.text()),
    ).toEqual(["C1党派介绍", "C2其他势力"]);
    expect(app.find("h1").text()).toContain("黑豹解放党");
    expect(app.findAll(".party-platform article")).toHaveLength(10);
    expect(app.findAll(".party-offices tbody tr")).toHaveLength(12);
    expect(app.findAll(".party-timeline li")).toHaveLength(6);
    expect(app.find("#historical-party").text()).toContain("真实黑豹党");
    expect(app.find("#governance").text()).toContain("制度设计草案");
    expect(party.artworks).toHaveLength(4);
    expect(app.find("main a[download]").attributes("href")).toContain(
      "ALL_POWER_Party_Atlas.md",
    );
  });
  it("restores a selected political current and updates it through the interactive controls", async () => {
    const { app, router } = await open("/parties?line=C02");
    expect(app.find(".party-current-detail").text()).toContain("Robert Shaw");
    await app.findAll(".party-current-controls button")[3]!.trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.query.line).toBe("C04");
    expect(app.find(".party-current-detail").text()).toContain("Ed Crawford");
    await router.push("/parties?line=unknown");
    await flushPromises();
    expect(app.find(".party-current-detail").text()).toContain("Trey Maxwell");
  });
  it("publishes all ten unchanged demands and keeps their related missions available", async () => {
    const { app } = await open("/parties");
    expect(app.find("#manifesto-title").text()).toBe(
      party.platform.publication.title,
    );
    const points = app.findAll(".party-platform article");
    expect(points).toHaveLength(10);
    for (const [index, point] of points.entries()) {
      const expected = party.platform.points[index]!;
      expect(point.find("h3").text()).toBe(expected.title);
      expect(point.find("p").text()).toBe(expected.text);
      expect(point.findAll("details .linked")).toHaveLength(
        expected.missionIds.length,
      );
    }
    expect(app.find(".party-manifesto-footer").text()).toContain(
      party.platform.publication.imprint,
    );
    expect(app.findAll(".party-offices .character-portrait img")).toHaveLength(
      12,
    );
  });
  it("reads every leader's three positions and supports keyboard selection without losing the page anchor", async () => {
    const { app, router } = await open("/parties?line=C02#currents");
    const buttons = app.findAll(".party-current-controls button");
    await buttons[1]!.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(router.currentRoute.value.query.line).toBe("C03");
    expect(router.currentRoute.value.hash).toBe("#currents");
    expect(document.activeElement).toBe(buttons[2]!.element);
    for (const [index, current] of party.currents.entries()) {
      await buttons[index]!.trigger("click");
      await flushPromises();
      expect(buttons[index]!.attributes("aria-pressed")).toBe("true");
      expect(app.findAll(".party-current-theses li")).toHaveLength(3);
      const detail = app.find(".party-current-detail");
      expect(detail.find("h3").text()).toBe(current.presentation.headline);
      expect(detail.text()).toContain(current.text);
      expect(detail.find(".party-current-tension").text()).toContain(
        current.presentation.tension,
      );
    }
    await buttons[3]!.trigger("keydown", { key: "Home" });
    await flushPromises();
    expect(router.currentRoute.value.query.line).toBe("C01");
  });
  it("defaults to a complete static reading for reduced motion and lets readers explicitly enable or pause it", async () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn(() => 1),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    const { app } = await open("/parties#currents");
    const toggle = app.find(".party-motion-toggle");
    expect(toggle.attributes("aria-pressed")).toBe("false");
    expect(app.find(".party-currents").classes()).not.toContain(
      "is-motion-active",
    );
    expect(app.findAll(".party-current-theses li")).toHaveLength(3);
    await toggle.trigger("click");
    expect(toggle.attributes("aria-pressed")).toBe("true");
    expect(app.find(".party-currents").classes()).toContain("is-motion-active");
    await toggle.trigger("click");
    expect(app.find(".party-currents").classes()).not.toContain(
      "is-motion-active",
    );
    expect(app.findAll(".party-current-theses li")).toHaveLength(3);
  });
  it("preserves the reading position on query changes and still follows a new section anchor", () => {
    const router = createArchiveRouter(createMemoryHistory());
    const scroll = router.options.scrollBehavior!;
    const from = {
      ...router.resolve("/parties?line=C01#currents"),
      name: "parties",
    };
    const to = {
      ...router.resolve("/parties?line=C02#currents"),
      name: "parties",
    };
    expect(scroll(to, from, null)).toBe(false);
    expect(
      scroll(
        { ...router.resolve("/parties?line=C02#platform"), name: "parties" },
        to,
        null,
      ),
    ).toEqual({ el: "#platform", top: 24 });
  });
  it("opens party illustrations in the shared keyboard gallery and closes it when navigating", async () => {
    const { app, router } = await open("/parties");
    await app.find(".place-hero button").trigger("click");
    await flushPromises();
    const gallery = app.find("dialog.concept-lightbox");
    expect(gallery.attributes()).toHaveProperty("open");
    expect(gallery.find("img").attributes("src")).toContain(
      "founding-hall.webp",
    );
    await gallery.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(gallery.find("img").attributes("src")).toContain(
      "survival-programs.webp",
    );
    await router.push("/characters?faction=family");
    await flushPromises();
    expect(gallery.attributes("open")).toBeUndefined();
  });
});
