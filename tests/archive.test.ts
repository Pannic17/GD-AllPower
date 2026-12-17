import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { archive, chapters, chapterPath } from "../src/data/archive";
import { legacyPages, normalizeLegacyHash } from "../src/router/legacy";
import { partyOwnership } from "../src/data/parties";
import { city } from "../src/data/city";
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
  return { router, app: wrapper };
}

describe("archive navigation and content", () => {
  it("uses civic flags as illustrations without design or download controls", async () => {
    const { app } = await open("/city#civic-symbols");
    const section = app.find("#civic-symbols");
    expect(section.findAll("figure")).toHaveLength(2);
    expect(section.findAll("a,button,details")).toHaveLength(0);
    for (const flag of city.symbols.flags) {
      expect(
        section.find('img[alt="' + flag.name + '"]').attributes("src"),
      ).toContain(flag.src);
      expect(section.text()).toContain(flag.name);
      expect(section.text()).not.toContain(flag.description);
    }
    expect(section.text()).not.toContain("下载");
    expect(section.text()).not.toContain("设计参考");
    expect(app.find("#city-life").exists()).toBe(true);
  });
  it("keeps illustrated settings separate from city content and redirects the former merged anchor", async () => {
    const { app, router } = await open("/overview?mission=M55");
    expect(router.currentRoute.value.path).toBe("/overview");
    expect(router.currentRoute.value.query.mission).toBe("M55");
    expect(app.find("h1").text()).toContain("基础设定");
    expect(app.findAll(".setting-rule,.settings-unresolved li")).toHaveLength(
      archive.fixedRules.length + archive.unresolved.length,
    );
    expect(app.findAll(".settings-closure-card")).toHaveLength(
      archive.closures.length,
    );
    expect(app.findAll(".setting-rule img")).toHaveLength(
      archive.fixedRules.length,
    );
    expect(app.findAll(".setting-rule-links a").length).toBeGreaterThan(
      archive.fixedRules.length,
    );
    await router.push("/city#story-settings");
    expect(router.currentRoute.value.path).toBe("/overview");
    await router.push("/city");
    await flushPromises();
    expect(app.find("#city-life").exists()).toBe(true);
    expect(app.find(".setting-rule").exists()).toBe(false);
    expect(app.findAll("#nav .nav-item").map((a) => a.text())).toEqual([
      "A1城市介绍",
      "A2地区介绍",
      "A3城市地图",
      "A4基础设定",
      "B1主角介绍",
      "B2角色档案",
      "C1党派介绍",
      "C2其他势力",
      "C3彩虹联盟",
      "D1逐幕剧情",
      "D2不同故事线",
      "D3终章与结尾",
      "D4任务档案",
      "E1历史映射",
      "E2剧情文档",
      "F1行动资源",
      "F2社区建设",
    ]);
  });
  it("preserves leadership stages and party-related ownership rows inside the party introduction", async () => {
    const { app, router } = await open("/leadership?line=C02");
    expect(router.currentRoute.value.path).toBe("/parties");
    expect(router.currentRoute.value.hash).toBe("#leadership");
    expect(router.currentRoute.value.query.line).toBe("C02");
    expect(
      app.findAll("#leadership .party-timeline > li[data-phase-id]"),
    ).toHaveLength(archive.leadership.length);
    expect(app.findAll("#leadership tbody tr")).toHaveLength(
      partyOwnership.length,
    );
    expect(app.find(".party-navigation").text()).toContain("历程与领导权");
    expect(app.find("#phases").exists()).toBe(true);
  });
  it("opens concept art, changes slides with the keyboard and closes accessibly", async () => {
    const { app, router } = await open("/city");
    await app
      .find('button[aria-label="放大概念图：新迦太基城市全景"]')
      .trigger("click");
    await flushPromises();
    const gallery = app.find("dialog.concept-lightbox");
    expect(gallery.attributes()).toHaveProperty("open");
    expect(gallery.find("img").attributes("src")).toContain("new-carthage.png");
    await gallery.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(gallery.find("img").attributes("src")).toContain("west-end.png");
    expect(router.currentRoute.value.path).toBe("/city");
    await gallery.find('button[aria-label="关闭概念图"]').trigger("click");
    await flushPromises();
    expect(gallery.attributes("open")).toBeUndefined();
  });
  it("updates district art when switching profiles and closes the gallery on route change", async () => {
    const { app, router } = await open("/districts/blackwood");
    expect(app.find(".place-hero-image").attributes("src")).toContain(
      "blackwood.png",
    );
    await app.find(".next-place").trigger("click");
    await vi.waitFor(() =>
      expect(router.currentRoute.value.path).toBe("/districts/velvet"),
    );
    await flushPromises();
    expect(app.find(".place-hero-image").attributes("src")).toContain(
      "velvet.png",
    );
    await app
      .find('button[aria-label="放大概念图：天鹅绒区"]')
      .trigger("click");
    await flushPromises();
    expect(app.find(".concept-lightbox").attributes()).toHaveProperty("open");
    await router.push("/missions");
    await flushPromises();
    expect(app.find(".concept-lightbox").attributes("open")).toBeUndefined();
  });
  it("resolves city routes and rejects nonexistent district profiles", async () => {
    const router = createArchiveRouter(createMemoryHistory());
    for (const path of [
      "/city",
      "/districts",
      "/map",
      ...city.districts.map((d) => `/districts/${d.slug}`),
    ]) {
      await router.push(path);
      expect(router.currentRoute.value.name).not.toBe("not-found");
    }
    await router.push("/districts/missing");
    expect(router.currentRoute.value.name).toBe("not-found");
  });
  it("searches districts and opens an individual district profile", async () => {
    const { app, router } = await open("/districts");
    expect(app.findAll(".district-card")).toHaveLength(8);
    await app.find('input[aria-label="搜索地区"]').setValue("Blackwood");
    await flushPromises();
    expect(app.findAll(".district-card")).toHaveLength(1);
    await app.find(".district-card h2 a").trigger("click");
    await vi.waitFor(() =>
      expect(router.currentRoute.value.path).toBe("/districts/blackwood"),
    );
    await flushPromises();
    expect(app.find("main").text()).toContain("M34");
    expect(app.find("main").text()).toContain("明确地点");
    expect(app.find("main").text()).toContain("新增");
  });
  it("restores map district and era, changes layers and filters landmarks", async () => {
    const { app, router } = await open("/map?district=blackwood&era=rupture");
    expect(app.find("svg image").attributes("href")).toContain(
      "new-carthage-atlas.png",
    );
    expect(app.find(".map-inspector").text()).toContain("1969年断裂");
    expect(app.findAll(".map-district")).toHaveLength(8);
    expect(app.findAll(".map-place")).toHaveLength(15);
    await app.find('select[aria-label="筛选地图设施"]').setValue("institution");
    await flushPromises();
    expect(app.findAll(".map-place")).toHaveLength(5);
    await app.find('select[aria-label="选择地图视图"]').setValue("diagram");
    await flushPromises();
    expect(app.find("svg image").exists()).toBe(false);
    expect(router.currentRoute.value.query.district).toBe("blackwood");
    await app.find('select[aria-label="选择城市年代"]').setValue("aftermath");
    await flushPromises();
    expect(app.find(".map-inspector").text()).toContain("遗产不止一种");
    expect(router.currentRoute.value.query.era).toBe("aftermath");
  });
  it("opens map facilities with the keyboard and links districts back to missions", async () => {
    const { app, router } = await open("/map");
    await app
      .find('g[aria-label="查看设施：州立大学校门"]')
      .trigger("keydown", { key: "Enter" });
    await flushPromises();
    expect(router.currentRoute.value.query.district).toBe("university");
    expect(app.find(".map-active-place").text()).toContain("州立大学校门");
    await app
      .find('g[aria-label="选择黑木区地区"]')
      .trigger("keydown", { key: "Enter" });
    await flushPromises();
    expect(router.currentRoute.value.query.district).toBe("blackwood");
    const task = app
      .findAll(".place-mission-list a")
      .find((a) => a.text().startsWith("M34"))!;
    await task.trigger("click");
    await flushPromises();
    await vi.waitFor(() =>
      expect(router.currentRoute.value.path).toBe("/missions"),
    );
    expect(router.currentRoute.value.query.mission).toBe("M34");
  });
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
    expect(normalizeLegacyHash("#chapter/VII/M63")).toBe("/chapters/act-7#M63");
    expect(normalizeLegacyHash("#line/betrayal/M38")).toBe(
      "/storylines/betrayal#M38",
    );
    expect(normalizeLegacyHash("#mission/M57")).toBe("/missions?mission=M57");
  });
  it("restores search filters from the URL and resets the full archive", async () => {
    const { router, app } = await open("/missions?act=VI&q=O%E2%80%99Connor");
    expect(app.findAll(".mission").length).toBeGreaterThan(0);
    expect(app.findAll(".mission").length).toBeLessThan(6);
    expect(app.find(".mission").text()).toContain("M56");
    await app.find("button.reset").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.query).toEqual({});
    expect(app.findAll(".mission")).toHaveLength(93);
    await app.find('input[aria-label="搜索任务"]').setValue("不存在的任务XYZ");
    await flushPromises();
    expect(app.find(".empty").exists()).toBe(true);
    expect(router.currentRoute.value.query.q).toBe("不存在的任务XYZ");
  });
  it("illustrates every mission and keeps the scene viewer inside its own collection", async () => {
    const { app } = await open("/missions?mission=M05");
    const scenes = archive.missions.map((m) => m.illustration);
    expect(new Set(scenes.map((scene) => scene.src)).size).toBe(93);
    expect(app.findAll(".mission-cover img")).toHaveLength(93);
    expect(app.find(".mission-scene img").attributes("src")).toContain(
      "missions/m05.webp",
    );
    await app.find(".mission-scene button").trigger("click");
    await flushPromises();
    const lightbox = app.find("dialog.concept-lightbox");
    expect(lightbox.attributes()).toHaveProperty("open");
    await lightbox.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(lightbox.find("img").attributes("src")).toContain(scenes[5].src);
    await lightbox.trigger("cancel");
    await flushPromises();
    expect(app.find("dialog").attributes()).toHaveProperty("open");
  });
  it("opens a shared mission URL with full narrative and historical mapping", async () => {
    const { app, router } = await open("/missions?mission=M57");
    expect(app.find("dialog").attributes()).toHaveProperty("open");
    expect(app.find("dialog").text()).toContain(
      archive.missions.find((m) => m.id === "M57")!.story[0],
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
  it("opens the linked finale node and follows the next selection", async () => {
    const { app, router } = await open("/chapters/act-7#M63");
    expect(app.find(".graph-reader #M63").exists()).toBe(true);
    await router.push("/chapters/act-7#B04");
    expect(app.find(".graph-reader #B04").exists()).toBe(true);
    await app.find('g[aria-label^="M64 "]').trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.hash).toBe("#M64");
    expect(app.find(".graph-reader #M64").exists()).toBe(true);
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
      .find('g[aria-label^="M64 "]')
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
  it("reads sourced records by date and links fictional tasks in both directions", async () => {
    const { app, router } = await open("/history?q=M28");
    expect(app.find(".folio").text()).toContain("鲍比·赫顿");
    expect(app.find(".folio").text()).toContain("1968.04.06");
    await app.find(".paging button:last-child").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.query.file).toBe("H53");
    expect(app.find(".folio").text()).toContain("海外流亡");
    await app.find(".task-links button").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.query.mission).toBe("M28");
    expect(app.find("dialog").text()).toContain("克利弗出逃");
    expect(archive.histories.length).toBeGreaterThanOrEqual(69);
    for (const h of archive.histories) {
      const paragraphs = h.facts.split("\n\n");
      expect(paragraphs).toHaveLength(4);
      const body = paragraphs.join("");
      expect(body.match(/\p{Script=Han}/gu)?.length).toBeGreaterThanOrEqual(300);
      expect(body.length).toBeLessThanOrEqual(500);
      for (const paragraph of paragraphs) {
        expect(paragraph.trim().length).toBeGreaterThan(40);
      }
      expect(h.sourceIds.length).toBeGreaterThan(0);
      expect(
        h.missionIds.every((id) =>
          archive.missions.find((m) => m.id === id)?.historyIds.includes(h.id),
        ),
      ).toBe(true);
    }
  });
  it("finds text in a later paragraph and renders the full historical account", async () => {
    const { app } = await open("/history?q=交保走出监狱");
    const folio = app.get(".folio");
    const paragraphs = folio.findAll("section:first-of-type > p");
    expect(paragraphs.map((p) => p.text())).toEqual(
      archive.histories.find((h) => h.id === "H32")!.facts.split("\n\n"),
    );
    expect(folio.findAll(".references a").length).toBeGreaterThan(0);
  });
  it("preserves people anchors, archive filters and fictional epilogues", async () => {
    const { app, router } = await open("/history?era=1973&topic=医疗与教育");
    expect(app.find(".folio").text()).toContain("贝尔蒙报告");
    await router.push("/history?q=E04");
    await flushPromises();
    expect(app.find(".empty").text()).toContain("虚构推演");
    await router.push("/history#real-HP04");
    await flushPromises();
    expect(app.find("#real-HP04").text()).toContain("Eldridge Cleaver");
  });
  it("separates actual historical years from fictional mission years", async () => {
    const { app } = await open("/history?history=H01");
    expect(app.find("dialog").text()).toContain("1921");
    expect(app.find("dialog").text()).toContain("并非1969年");
    expect(app.findAll("dialog .folio section:first-of-type > p")).toHaveLength(4);
    expect(app.find("dialog").text()).toContain("M34");
  });
  it("keeps the proprietary notice on routed pages", async () => {
    const { app } = await open("/license");
    expect(app.find("footer").text()).toContain("保留所有权利");
    expect(app.find(".license-text").text()).toContain("商业和非商业用途");
  });
});

it("keeps every main mission in order across chapters, character indexes and the new handoffs", () => {
  const main = archive.missions.filter((m) => m.type === "main");
  expect(main).toHaveLength(64);
  for (const [i, m] of main.entries()) {
    expect(m.id).toBe("M" + String(i + 1).padStart(2, "0"));
    expect(m.storylineIds.length).toBeGreaterThan(0);
    for (const id of m.characterIds) {
      expect(archive.characters.find((c) => c.id === id)?.missionIds).toContain(
        m.id,
      );
    }
  }
  for (const [id, title] of Object.entries({
    M05: "夜班名单",
    M28: "西区警察局",
    M32: "流亡古巴",
    M34: "黑木区大屠杀",
    M35: "从灰烬中重生",
    M36: "谁来付账",
    M49: "放逐",
    M63: "一切权力",
    M64: "最后的黑豹",
  }))
    expect(main.find((m) => m.id === id)?.title).toBe(title);
});
