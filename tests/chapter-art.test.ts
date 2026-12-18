import { archive, chapters, chapterPath } from "../src/data/archive";
import { guides } from "../src/data/chapter-guides";
import { profileById } from "../src/data/people";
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
    expect(app.find(".graph-reader").text()).toContain("M59");
  });
});

describe("interactive chapter guides", () => {
  it("covers every chapter and every mission without crossing act boundaries", async () => {
    const { app } = await open("/chapters");
    expect(app.findAll(".chapter-card .diagram-preview")).toHaveLength(9);
    for (const chapter of chapters) {
      const guide = guides[chapter.id];
      const ids = new Set(guide.nodes.flatMap((n) => n.tasks));
      if (chapter.id === "E") ["E01", "E08"].forEach((id) => ids.add(id));
      if (chapter.id === "VII")
        ["M59", "M60", "M61", "M62", "M63", "M64"].forEach((id) => ids.add(id));
      expect(ids).toEqual(
        new Set(
          archive.missions
            .filter((m) => m.actId === chapter.id)
            .map((m) => m.id),
        ),
      );
      for (const n of guide.nodes) {
        if (n.sceneId) expect(n.tasks).toContain(n.sceneId);
        if (n.person) expect(profileById(n.person)?.portrait.src).toBeTruthy();
      }
    }
  });
  it("follows the chapter, updates each diagram and keeps the selection after reading a task", async () => {
    const { app, router } = await open("/chapters/prologue");
    for (const chapter of chapters.filter(
      (c) => !["E", "VII"].includes(c.id),
    )) {
      await router.push(chapterPath(chapter.id));
      await flushPromises();
      const guide = guides[chapter.id];
      expect(app.get("#guide-heading").text()).toBe(guide.title);
      const buttons = app.findAll("#chapter-guide .guide-main button");
      expect(buttons).toHaveLength(guide.nodes.length);
      for (const [i, item] of guide.nodes.entries()) {
        await buttons[i].trigger("click");
        expect(buttons[i].attributes("aria-pressed")).toBe("true");
        expect(app.get(".guide-reading h3").text()).toBe(item.title);
        expect(app.get(".guide-still span").text()).toContain(
          item.sceneId ?? item.tasks[0],
        );
        expect(app.findAll(".guide-tasks em").map((tag) => tag.text())).toEqual(
          item.tasks,
        );
      }
    }
    await app.get(".guide-tasks button").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.query.mission).toBe("M58");
    expect(app.get("dialog #detail-title").text()).toBe("黑色寒冬");
    await app.get(".close-dialog").trigger("click");
    await flushPromises();
    expect(app.get(".guide-reading h3").text()).toContain("命令链");
  });
  it("keeps the finale overview and the detailed branch graph in sync", async () => {
    const { app, router } = await open("/chapters/act-7#B11");
    expect(app.get(".guide-reading h3").text()).toBe(archive.routes[3].peak);
    await app.findAll(".paths button")[4].trigger("click");
    await flushPromises();
    expect(app.find(".graph-reader #B16").exists()).toBe(true);
    expect(app.findAll(".guide-tasks button")).toHaveLength(6);
    expect(
      app
        .get(".chapter-concepts-routes [data-route-art]")
        .attributes("data-route-art"),
    ).toBe("R5");
    await app.get(".graph-controls button").trigger("click");
    await flushPromises();
    expect(app.get(".guide-reading h3").text()).toBe("共同前奏");
    await router.push("/chapters/act-7#B07");
    await flushPromises();
    expect(app.get(".paths button[aria-pressed=true]").text()).toContain(
      "最后的公社",
    );
  });
  it("combines epilogue lenses independently from the two fixed bookends", async () => {
    const { app } = await open("/chapters/epilogue#E04");
    await app.findAll(".outcomes fieldset button")[4].trigger("click");
    expect(app.findAll(".guide-tasks em").map((t) => t.text())).toEqual([
      "E04",
      "E06",
    ]);
    await app.findAll(".outcomes fieldset button")[1].trigger("click");
    expect(app.findAll(".guide-tasks em").map((t) => t.text())).toEqual([
      "E03",
      "E06",
    ]);
    expect(
      app.findAll(".outcomes .common").map((t) => t.text().slice(0, 3)),
    ).toEqual(["E01", "E08"]);
  });
});
