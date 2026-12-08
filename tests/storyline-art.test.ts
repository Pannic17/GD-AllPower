import { beforeAll, afterEach, describe, it, expect, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { storylineArt } from "../src/data/storyline-art";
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

describe("storyline concept art", () => {
  it("shows one postcard per overview entry while keeping complete art groups and narrative in detail pages", async () => {
    const { app, router } = await open("/storylines");
    expect(app.findAll(".storyline-card")).toHaveLength(7);
    expect(
      app.findAll("main .chapter-mission, main .storyline-concepts"),
    ).toHaveLength(0);
    expect(app.findAll(".storyline-card img")).toHaveLength(7);
    expect(
      app.findAll(".storyline-card img").map((img) => img.attributes("src")),
    ).toEqual(
      storylineArt.lines.map((group) =>
        expect.stringContaining(group.artworks[0].src),
      ),
    );
    for (const group of storylineArt.lines) {
      await router.push("/storylines/" + group.slug);
      await flushPromises();
      const section = app.find(
        '[data-storyline-art="' + group.storylineId + '"]',
      );
      const images = section.findAll("img");
      expect(images).toHaveLength(3);
      expect(images.map((img) => img.attributes("src"))).toEqual(
        group.artworks.map((a) => expect.stringContaining(a.src)),
      );
      expect(app.findAll(".chapter-prose").length).toBeGreaterThan(0);
    }
  });
  it("links illustrations to their narrative stages and preserves the selected reading mode", async () => {
    const { app, router } = await open("/storylines/medicine?mode=outline");
    const art = storylineArt.lines.find((g) => g.slug === "medicine")!
      .artworks[0];
    await app.find(".storyline-art-stage").trigger("click");
    await vi.waitFor(() =>
      expect(router.currentRoute.value.hash).toBe("#" + art.stageId),
    );
    expect(router.currentRoute.value.query.mode).toBe("outline");
    expect(app.find("#" + art.stageId).text()).toContain("M23");
    expect(app.findAll(".chapter-prose")).toHaveLength(0);
    expect(app.findAll(".storyline-concepts img")).toHaveLength(3);
  });
  it("opens new artwork, supports keyboard browsing and closes on storyline change", async () => {
    const { app, router } = await open("/storylines/bellandi");
    const group = storylineArt.lines.find((g) => g.slug === "bellandi")!;
    await app.find(".storyline-concepts .concept-image").trigger("click");
    await flushPromises();
    const dialog = app.find("dialog.concept-lightbox");
    expect(dialog.attributes()).toHaveProperty("open");
    expect(dialog.find("img").attributes("src")).toContain(
      group.artworks[0].src,
    );
    await dialog.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(dialog.find("img").attributes("src")).toContain(
      group.artworks[1].src,
    );
    await router.push("/storylines/justice");
    await flushPromises();
    expect(dialog.attributes("open")).toBeUndefined();
    expect(app.find('[data-storyline-art="SL04"]').exists()).toBe(true);
  });
});
