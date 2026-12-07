import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { archive, chapters, chapterPath } from "../src/data/archive";
import { legacyPages, normalizeLegacyHash } from "../src/router/legacy";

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
  return { router, app: wrapper };
}

describe("archive navigation and content", () => {
  it("resolves every chapter, storyline and exclusive ending route", async () => {
    const router = createArchiveRouter(createMemoryHistory());
    for (const path of [
      ...chapters.map((c) => chapterPath(c.id)),
      ...archive.storylines.map((l) => `/storylines/${l.slug}`),
      ...archive.routes.map((r) => `/routes/${r.id.toLowerCase()}`),
    ]) {
      await router.push(path);
      expect(router.currentRoute.value.fullPath).toBe(path);
      expect(router.currentRoute.value.name).not.toBe("not-found");
    }
    await router.push("/chapters/act-99");
    expect(router.currentRoute.value.name).toBe("not-found");
    await router.push("/storylines/missing");
    expect(router.currentRoute.value.name).toBe("not-found");
  });
  it("preserves legacy bookmarks and maps old pages to valid router locations", async () => {
    const router = createArchiveRouter(createMemoryHistory());
    for (const path of Object.values(legacyPages)) {
      await router.push(path);
      expect(router.currentRoute.value.name).not.toBe("not-found");
    }
    expect(normalizeLegacyHash("#chapter/VII/M59")).toBe("/chapters/act-7#M59");
    expect(normalizeLegacyHash("#line/betrayal/M34")).toBe(
      "/storylines/betrayal#M34",
    );
    expect(normalizeLegacyHash("#mission/M53")).toBe("/missions?mission=M53");
  });
  it("restores search filters from the URL and resets the full archive", async () => {
    const { router, app } = await open("/missions?act=VI&q=O%E2%80%99Connor");
    expect(app.findAll(".mission").length).toBeGreaterThan(0);
    expect(app.findAll(".mission").length).toBeLessThan(6);
    expect(app.find(".mission").text()).toContain("M52");
    await app.find("button.reset").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.query).toEqual({});
    expect(app.findAll(".mission")).toHaveLength(89);
    await app.find('input[aria-label="搜索任务"]').setValue("不存在的任务XYZ");
    await flushPromises();
    expect(app.find(".empty").exists()).toBe(true);
    expect(router.currentRoute.value.query.q).toBe("不存在的任务XYZ");
  });
  it("opens a shared mission URL with full narrative and historical mapping", async () => {
    const { app, router } = await open("/missions?mission=M53");
    expect(app.find("dialog").attributes()).toHaveProperty("open");
    expect(app.find("dialog").text()).toContain(
      archive.missions.find((m) => m.id === "M53")!.story[0],
    );
    await app.find('button[aria-label="关闭详情"]').trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.query.mission).toBeUndefined();
    expect(app.find("dialog").attributes("open")).toBeUndefined();
  });
  it("navigates from mission details into the chapter without leaving the dialog open", async () => {
    const { app, router } = await open("/missions?mission=M03");
    await app.find("dialog a.linked").trigger("click");
    await flushPromises();
    await vi.waitFor(() =>
      expect(router.currentRoute.value.path).toBe("/chapters/act-1"),
    );
    expect(router.currentRoute.value.hash).toBe("#M03");
    expect(app.find("dialog").attributes("open")).toBeUndefined();
    expect(app.find("#M03").exists()).toBe(true);
  });
  it("switches terminal branches without flattening mutually exclusive stories", async () => {
    const { app } = await open("/chapters/act-7");
    expect(app.findAll("svg .graph-node")).toHaveLength(29);
    const route = archive.routes[4];
    await app
      .findAll(".graph-controls button")
      .find((button) => button.text().startsWith("R5"))!
      .trigger("click");
    expect(app.find(".graph-reader").text()).toContain(route.missionIds[0]);
    await app
      .find('g[aria-label^="M60 "]')
      .trigger("keydown", { key: "Enter" });
    expect(app.find(".graph-reader").text()).toContain("最后的黑豹");
  });
  it("switches storyline outline and full narrative and keeps intersections navigable", async () => {
    const { app, router } = await open("/storylines/betrayal?mode=outline");
    expect(app.findAll(".chapter-prose")).toHaveLength(0);
    expect(app.findAll(".story-intersections a").length).toBeGreaterThan(0);
    const full = app
      .findAll(".story-read-controls button")
      .find((b) => b.text() === "连续阅读全文")!;
    await full.trigger("click");
    await flushPromises();
    expect(app.findAll(".chapter-prose").length).toBeGreaterThan(0);
    expect(router.currentRoute.value.query.mode).toBe("full");
    const intersection = app.find(".story-intersections a");
    await intersection.trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toMatch(/^\/storylines\//);
    expect(router.currentRoute.value.hash).toMatch(/^#[ME]\d{2}$/);
  });
  it("separates actual historical years from fictional mission years", async () => {
    const { app } = await open("/history?history=H01");
    expect(app.find("dialog").text()).toContain("1921");
    expect(app.find("dialog").text()).toContain("并非1969年");
    expect(app.find("dialog").text()).toContain("M31");
  });
  it("keeps the proprietary notice on routed pages", async () => {
    const { app } = await open("/license");
    expect(app.find("footer").text()).toContain("保留所有权利");
    expect(app.find(".license-text").text()).toContain("商业和非商业用途");
  });
});
