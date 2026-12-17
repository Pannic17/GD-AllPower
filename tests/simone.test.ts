import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { peopleData, characterPath } from "../src/data/people";
import { archive } from "../src/data/archive";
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
describe("protagonist presentation and institution ordering", () => {
  it("separates Simone from the character directory and preserves institution order", async () => {
    const { app } = await open("/characters");
    expect(app.find(".simone-spotlight").exists()).toBe(false);
    expect(app.find("h1").text()).toContain("角色档案");
    expect(app.find('a[href="/protagonist"]').exists()).toBe(true);
    expect(app.findAll(".person-card")).toHaveLength(58);
    expect(
      app.findAll(".faction-section").map((s) => s.attributes("data-faction")),
    ).toEqual([
      "party",
      "family",
      "movements",
      "local-politics",
      "law-enforcement",
      "state",
      "federal",
      "medicine",
      "capital",
    ]);
    expect(app.find("#faction-party").findAll(".person-card")).toHaveLength(11);
    expect(app.find("#faction-party").text()).not.toContain("Simone Carter");
  });
  it("keeps directory search scoped to the other 58 characters and retains faction filters", async () => {
    const { app, router } = await open("/characters?q=Simone%20Carter");
    expect(app.find(".simone-spotlight").exists()).toBe(false);
    expect(app.findAll(".person-card")).toHaveLength(0);
    expect(app.find("[role=status]").text()).toContain("0 / 58");
    await router.push("/characters?faction=fbi");
    await flushPromises();
    expect(app.find(".simone-spotlight").exists()).toBe(false);
    expect(app.findAll(".person-card")).toHaveLength(8);
    expect(app.find("main").text()).toContain("Richard Hale");
    expect(app.find("main").text()).not.toContain("Richard Noland");
    await router.push("/characters?faction=federal");
    await flushPromises();
    expect(app.findAll(".person-card")).toHaveLength(5);
    expect(app.find("main").text()).toContain("Richard Noland");
    expect(app.find("main").text()).not.toContain("Richard Hale");
    expect(peopleData.characters.find((c) => c.id === "C06")!.factionId).toBe(
      "party",
    );
  });
  it("opens the complete dossier by default, preserves it when toggled, and opens the four postcards in the gallery", async () => {
    const { app, router } = await open("/protagonist");
    expect(app.find(".simone-feature").exists()).toBe(true);
    expect(app.findAll(".simone-postcard")).toHaveLength(4);
    expect(app.findAll(".simone-life-scene")).toHaveLength(3);
    const dossier = app.find("details.simone-full-dossier");
    expect((dossier.element as HTMLDetailsElement).open).toBe(true);
    const biography = app.find(".simone-original-background").text();
    (dossier.element as HTMLDetailsElement).open = false;
    await dossier.trigger("toggle");
    await flushPromises();
    expect((dossier.element as HTMLDetailsElement).open).toBe(false);
    (dossier.element as HTMLDetailsElement).open = true;
    await dossier.trigger("toggle");
    await flushPromises();
    expect((dossier.element as HTMLDetailsElement).open).toBe(true);
    expect(app.find(".simone-original-background").text()).toBe(biography);
    await app
      .find('.simone-dossier-index a[href="/protagonist#simone-identity"]')
      .trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.hash).toBe("#simone-identity");
    expect((dossier.element as HTMLDetailsElement).open).toBe(true);
    expect(app.findAll(".simone-biography-chapter")).toHaveLength(7);
    expect(app.findAll(".simone-arc > li")).toHaveLength(7);
    expect(app.find("#simone-open-questions").text()).toContain("生日");
    expect(app.find(".simone-original-background").text()).toContain(
      "所有路线必然存活",
    );
    await app
      .find('button[aria-label="放大概念图：Simone · 主角肖像"]')
      .trigger("click");
    await flushPromises();
    const gallery = app.find(".concept-lightbox");
    expect(gallery.attributes()).toHaveProperty("open");
    expect(gallery.find("img").attributes("src")).toContain("c05-afro.webp");
    await gallery.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(gallery.find("img").attributes("src")).toContain(
      "/simone/street-afro.webp",
    );
    await router.push("/characters");
    await flushPromises();
    expect(gallery.attributes("open")).toBeUndefined();
    await router.push("/characters/simone-carter");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/protagonist");
    expect(gallery.attributes("open")).toBeUndefined();
    expect(app.find(".simone-feature").exists()).toBe(true);
    await router.push(characterPath("C02"));
    await flushPromises();
    expect(app.find(".simone-feature").exists()).toBe(false);
    expect(app.find("h1").text()).toBe("Robert Shaw");
    expect(app.find("#timeline").exists()).toBe(true);
  });
  it("shows personal and party ties at the bottom while omitting public-office contacts and task listings", async () => {
    const { app, router } = await open("/protagonist");
    const ids = () =>
      app
        .findAll(".simone-personal-card")
        .map((card) => card.attributes("data-person-id"));
    expect(ids().sort()).toEqual([
      "C01",
      "C02",
      "C03",
      "C04",
      "C06",
      "C10",
      "C13",
      "C14",
      "C15",
      "C16",
    ]);
    const relations = app.find("#relationships");
    for (const name of [
      "Robert Shaw",
      "Franklin Humphrey",
      "Trey Maxwell",
      "Ed Crawford",
      "Evelyn Brooks",
      "Audrey Dawson",
    ])
      expect(relations.text()).toContain(name);
    for (const name of [
      "Bellandi",
      "Clarence",
      "Richard Hale",
      "Nathaniel",
      "Donnelly",
      "Kincaid",
      "Vance",
    ])
      expect(relations.text()).not.toContain(name);
    expect(app.find(".simone-feature").element.lastElementChild?.id).toBe(
      "relationships",
    );
    expect(app.find("main").text()).not.toContain("关联任务");
    expect(app.findAll("#timeline li")).toHaveLength(0);
    expect(app.findAll(".simone-arc button")).toHaveLength(0);
    expect(
      app
        .findAll("main button")
        .some((button) => /^[MBE]\d{2}\s/.test(button.text())),
    ).toBe(false);
    expect(
      archive.relationships.some(
        (relation) =>
          [relation.from, relation.to].includes("C05") &&
          [relation.from, relation.to].includes("C02"),
      ),
    ).toBe(true);
    await router.push("/protagonist?relationQ=Vivian#relationships");
    await flushPromises();
    expect(ids()).toEqual(["C14"]);
    await router.push("/protagonist?relationQ=Robert#relationships");
    await flushPromises();
    expect(ids()).toEqual(["C02"]);
    await router.push("/protagonist?relationType=friendship#relationships");
    await flushPromises();
    expect(ids()).toEqual(["C16", "C15"]);
    await router.push("/protagonist?relationType=political#relationships");
    await flushPromises();
    expect(ids()).toEqual(["C01", "C02", "C03", "C04", "C10", "C13"]);
    await router.push("/protagonist?relationType=command#relationships");
    await flushPromises();
    expect(ids()).toEqual([]);
    await app.find(".simone-personal-empty button").trigger("click");
    await flushPromises();
    expect(ids().sort()).toEqual([
      "C01",
      "C02",
      "C03",
      "C04",
      "C06",
      "C10",
      "C13",
      "C14",
      "C15",
      "C16",
    ]);
  });
  it("keeps reduced motion static by default and permits explicit animation controls", async () => {
    const preference = Object.assign(new EventTarget(), {
      matches: true,
      media: "(prefers-reduced-motion: reduce)",
    });
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => preference),
    );
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn(() => 1),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    const { app } = await open("/protagonist");
    const feature = app.find(".simone-feature");
    expect(feature.classes()).not.toContain("motion-enabled");
    expect(app.findAll(".simone-postcard img")).toHaveLength(4);
    expect(app.findAll(".simone-life-scene")).toHaveLength(3);
    for (const scene of app.findAll(".simone-life-scene")) {
      expect(scene.find("h2").text().length).toBeGreaterThan(0);
      expect(
        scene.findAll("p").some((paragraph) => paragraph.text().length > 20),
      ).toBe(true);
    }
    const toggle = app.find(".simone-motion-toggle");
    expect(toggle.exists()).toBe(true);
    expect(toggle.text()).toBe("开启动效");
    expect(toggle.attributes("aria-pressed")).toBe("true");

    await toggle.trigger("click");
    expect(feature.classes()).toContain("motion-enabled");
    expect(toggle.text()).toBe("暂停动效");
    expect(toggle.attributes("aria-pressed")).toBe("false");
    await toggle.trigger("click");
    expect(feature.classes()).not.toContain("motion-enabled");
    expect(toggle.attributes("aria-pressed")).toBe("true");
    expect(app.findAll(".simone-postcard img")).toHaveLength(4);

    preference.matches = false;
    preference.dispatchEvent(new Event("change"));
    await flushPromises();
    expect(feature.classes()).toContain("motion-enabled");
    expect(toggle.attributes("aria-pressed")).toBe("false");
    await toggle.trigger("click");
    expect(feature.classes()).not.toContain("motion-enabled");

    preference.matches = true;
    preference.dispatchEvent(new Event("change"));
    await flushPromises();
    expect(feature.classes()).not.toContain("motion-enabled");
    expect(toggle.exists()).toBe(true);
    await toggle.trigger("click");
    expect(feature.classes()).toContain("motion-enabled");
    expect(app.findAll(".simone-life-scene")).toHaveLength(3);
  });
});
