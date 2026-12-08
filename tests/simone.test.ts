import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { peopleData, characterPath } from "../src/data/people";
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
  it("leads with Simone exactly once and follows the requested institution order", async () => {
    const { app } = await open("/characters");
    expect(
      app.find("main").findAll("section")[0]!.attributes("data-character"),
    ).toBe("C05");
    expect(app.find("h1").text()).toContain("Simone Carter");
    expect(app.find(".simone-signature img").attributes("src")).toContain(
      "c05-special.webp",
    );
    expect(app.findAll(".simone-scenes article")).toHaveLength(3);
    expect(app.findAll(".person-card")).toHaveLength(57);
    expect(
      app.findAll(".faction-section").map((s) => s.attributes("data-faction")),
    ).toEqual([
      "party",
      "family",
      "movements",
      "bellandi",
      "fbi",
      "ncpd",
      "county-police",
      "state-police",
      "state",
      "federal",
      "medicine",
      "capital",
    ]);
    expect(app.find("#faction-party").findAll(".person-card")).toHaveLength(11);
    expect(app.find("#faction-party").text()).not.toContain("Simone Carter");
  });
  it("keeps search complete and never shows an unrelated protagonist in filtered results", async () => {
    const { app, router } = await open("/characters?q=Simone%20Carter");
    expect(app.find(".simone-spotlight").exists()).toBe(true);
    expect(app.findAll(".person-card")).toHaveLength(0);
    expect(app.find("[role=status]").text()).toContain("1 / 58");
    await router.push("/characters?faction=fbi");
    await flushPromises();
    expect(app.find(".simone-spotlight").exists()).toBe(false);
    expect(app.findAll(".person-card")).toHaveLength(3);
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
  it("opens the special portrait and navigates to the matching scene images by keyboard", async () => {
    const { app, router } = await open("/characters");
    await app.find(".simone-signature button").trigger("click");
    await flushPromises();
    const gallery = app.find(".concept-lightbox");
    expect(gallery.attributes()).toHaveProperty("open");
    expect(gallery.find("img").attributes("src")).toContain("c05-special.webp");
    await gallery.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(gallery.find("img").attributes("src")).toContain(
      "/simone/street.webp",
    );
    await router.push(characterPath("C05"));
    await flushPromises();
    expect(gallery.attributes("open")).toBeUndefined();
    expect(app.find(".simone-gallery-expanded").exists()).toBe(true);
    expect(app.find(".person-background").text()).toContain("所有路线必然存活");
    await router.push(characterPath("C02"));
    await flushPromises();
    expect(app.find(".simone-spotlight").exists()).toBe(false);
    expect(app.find(".simone-gallery").exists()).toBe(false);
    expect(app.find("h1").text()).toBe("Robert Shaw");
  });
});
