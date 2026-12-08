import { beforeAll, afterEach, describe, it, expect, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { chapterArt } from "../src/data/chapter-art";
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
describe("chapter concept art", () => {
  it("covers every chapter without reusing another chapter's artwork", async () => {
    const { app, router } = await open("/chapters");
    expect(app.findAll(".chapter-card")).toHaveLength(9);
    expect(app.findAll(".chapter-card img")).toHaveLength(9);
    expect(
      app.findAll(".chapter-card img").map((img) => img.attributes("src")),
    ).toEqual(
      chapterArt.chapters.map((group) =>
        expect.stringContaining(group.artworks[0].src),
      ),
    );
    expect(app.findAll(".postcard-number").map((item) => item.text())).toEqual([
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
    expect(app.find(".chapter-concepts").exists()).toBe(false);
    expect(app.find(".chapter-mission").exists()).toBe(false);
    for (const group of chapterArt.chapters) {
      await router.push("/chapters/" + group.slug);
      await flushPromises();
      const images = app.findAll(
        ".chapter-concepts:not(.chapter-concepts-routes) img",
      );
      expect(images).toHaveLength(group.chapterId === "VII" ? 1 : 3);
      expect(
        images.every((image) =>
          image.attributes("src")?.includes("/chapters/" + group.slug + "/"),
        ),
      ).toBe(true);
    }
  });
  it("opens a chapter image and moves through the picture group with the keyboard", async () => {
    const { app } = await open("/chapters/act-2");
    await app.find(".chapter-concepts .concept-image").trigger("click");
    await flushPromises();
    const dialog = app.find("dialog.concept-lightbox");
    expect(dialog.attributes()).toHaveProperty("open");
    expect(dialog.find("img").attributes("src")).toContain("morning-table");
    await dialog.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(dialog.find("img").attributes("src")).toContain("community-clinic");
  });
  it("shows only the selected ending route's illustration alongside its branch", async () => {
    const { app } = await open("/chapters/act-7");
    expect(
      app.findAll(".chapter-concepts-routes [data-route-art]"),
    ).toHaveLength(5);
    await app
      .find(
        '.chapter-concepts-routes [data-route-art="R4"] button.chapter-concept-route',
      )
      .trigger("click");
    await flushPromises();
    expect(
      app.findAll(".chapter-concepts-routes [data-route-art]"),
    ).toHaveLength(1);
    expect(
      app.find('.chapter-concepts-routes [data-route-art="R4"]').exists(),
    ).toBe(true);
    expect(app.find(".graph-reader").text()).toContain("B11");
    await app
      .findAll(".graph-controls button")
      .find((button) => button.text() === "全部路线")!
      .trigger("click");
    await flushPromises();
    expect(
      app.findAll(".chapter-concepts-routes [data-route-art]"),
    ).toHaveLength(5);
    expect(app.find(".graph-reader").text()).toContain("M55");
  });
});
