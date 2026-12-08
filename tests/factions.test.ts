import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { factionAtlas } from "../src/data/factions";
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
describe("single-page introduction to other powers", () => {
  it("keeps federal and municipal police separate while nesting county and state police under the state government", async () => {
    const { app, router } = await open("/factions?kind=law-enforcement");
    expect(
      app
        .findAll(".faction-dossier")
        .map((e) => e.attributes("data-institution")),
    ).toEqual(["fbi", "ncpd"]);
    expect(app.findAll(".faction-group-heading")).toHaveLength(1);
    expect(app.find("#faction-ncpd").text()).toContain("西区分局");
    expect(app.find("#faction-county-police").exists()).toBe(false);
    expect(app.find("#faction-state-police").exists()).toBe(false);
    await router.push("/factions?kind=state");
    await flushPromises();
    expect(app.findAll(".faction-dossier")).toHaveLength(1);
    const state = app.find("#faction-state");
    expect(state.find("#faction-county-police").text()).toContain("Kincaid");
    expect(state.find("#faction-state-police").text()).toContain("Vance");
    expect(state.findAll(".faction-subinstitution")).toHaveLength(2);
    expect(app.findAll(".factions-jump a")).toHaveLength(1);
    await router.push("/factions?kind=law-enforcement");
    await flushPromises();
    expect(app.find(".faction-color-label").exists()).toBe(false);
    const ellis = app.find(
      '#faction-ncpd .faction-people a[href="/characters/nathaniel-ellis"]',
    );
    await ellis.trigger("click");
    await flushPromises();
    await vi.waitFor(() =>
      expect(router.currentRoute.value.path).toBe(
        "/characters/nathaniel-ellis",
      ),
    );
    await flushPromises();
    expect(app.find(".person-background").text()).toContain("M54");
  });
  it("finds subordinate policing through its parent and preserves internal anchors", async () => {
    const { app, router } = await open("/factions?q=Kincaid");
    expect(app.findAll(".faction-dossier")).toHaveLength(1);
    expect(app.find(".faction-dossier").attributes("data-institution")).toBe(
      "state",
    );
    await app
      .find('a[href="/factions#faction-county-police"]')
      .trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.hash).toBe("#faction-county-police");
    expect(app.find("#faction-state #faction-county-police").exists()).toBe(
      true,
    );
    await router.push("/factions?q=Vance");
    await flushPromises();
    expect(app.find("#faction-state").exists()).toBe(true);
    expect(
      app.find(".faction-dossier[data-institution=state-police]").exists(),
    ).toBe(false);
    expect(app.find("#faction-state #faction-state-police").exists()).toBe(
      true,
    );
  });
  it("shows all historical comparisons with sources and opens linked game tasks in place", async () => {
    const { app, router } = await open("/factions");
    expect(app.findAll(".faction-history")).toHaveLength(11);
    expect(app.findAll(".faction-history-topic")).toHaveLength(36);
    for (const topic of app.findAll(".faction-history-topic")) {
      expect(topic.findAll(".faction-history-comparison>section")).toHaveLength(
        2,
      );
      expect(
        topic.findAll(".faction-history-sources a").length,
      ).toBeGreaterThan(0);
      expect(
        topic
          .findAll(".faction-history-sources a")
          .every((a) => a.attributes("href")?.startsWith("https://")),
      ).toBe(true);
    }
    const medicine = app.find("#history-medicine");
    expect(medicine.text()).toContain("不能相互替代");
    expect(app.find("#history-state").text()).toContain("1985年");
    expect(app.find("#history-federal").text()).toContain("R5");
    await medicine.find(".faction-history-missions button").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions");
    expect(router.currentRoute.value.query.mission).toBe("M06");
    await app.find('button[aria-label="关闭详情"]').trigger("click");
    await flushPromises();
    await app.find('input[aria-label="搜索势力"]').setValue("HOLC");
    await flushPromises();
    expect(app.findAll(".faction-dossier")).toHaveLength(1);
    expect(app.find(".faction-dossier").attributes("data-institution")).toBe(
      "capital",
    );
  });
  it("opens each institution artwork in the keyboard gallery without leaving the shared page", async () => {
    const { app, router } = await open("/factions");
    await app.find("#faction-fbi .faction-overview button").trigger("click");
    await flushPromises();
    const gallery = app.find("dialog.concept-lightbox");
    expect(gallery.attributes()).toHaveProperty("open");
    expect(gallery.find("img").attributes("src")).toContain(
      "/factions/fbi/exterior.webp",
    );
    await gallery.trigger("keydown", { key: "ArrowRight" });
    await flushPromises();
    expect(gallery.find("img").attributes("src")).toContain(
      "/factions/fbi/interior.webp",
    );
    expect(router.currentRoute.value.path).toBe("/factions");
    await gallery.find('button[aria-label="关闭概念图"]').trigger("click");
    await flushPromises();
    expect(gallery.attributes("open")).toBeUndefined();
  });
  it("places all institutions after the party without separate detail links", async () => {
    const { app, router } = await open("/factions");
    expect(
      app
        .findAll("#nav .nav-item")
        .slice(6, 8)
        .map((a) => a.text()),
    ).toEqual(["C1党派介绍", "C2其他势力"]);
    expect(
      app
        .findAll(".faction-dossier")
        .map((a) => a.attributes("data-institution")),
    ).toEqual([
      "bellandi",
      "fbi",
      "ncpd",
      "university",
      "medicine",
      "federal",
      "state",
      "capital",
      "community",
    ]);
    expect(app.findAll(".factions-jump a")).toHaveLength(9);
    const arts = app.findAll(".faction-overview img,.faction-art-spread img");
    expect(arts).toHaveLength(22);
    expect(new Set(arts.map((img) => img.attributes("src"))).size).toBe(22);
    expect(
      arts.every((img) => img.attributes("src")?.includes("/factions/")),
    ).toBe(true);
    expect(
      app
        .findAll("main a")
        .some((a) => a.attributes("href")?.startsWith("/factions/")),
    ).toBe(false);
    expect(app.find("main a[download]").attributes("href")).toContain(
      "ALL_POWER_Factions_Atlas.md",
    );
    await router.push("/factions/fbi");
    expect(router.currentRoute.value.name).toBe("not-found");
  });
  it("restores filters and clears them when following a cross-institution anchor", async () => {
    const { app, router } = await open("/factions?kind=knowledge");
    expect(app.findAll(".faction-dossier")).toHaveLength(2);
    await app.find('input[aria-label="搜索势力"]').setValue("John Caldwell");
    await flushPromises();
    expect(router.currentRoute.value.query.q).toBe("John Caldwell");
    expect(app.findAll(".faction-dossier")).toHaveLength(1);
    expect(app.find(".faction-dossier").attributes("data-institution")).toBe(
      "medicine",
    );
    await app
      .find(
        '#faction-medicine .faction-connections a[href="/factions#faction-fbi"]',
      )
      .trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions");
    expect(router.currentRoute.value.hash).toBe("#faction-fbi");
    expect(router.currentRoute.value.query).toEqual({});
    expect(app.findAll(".faction-dossier")).toHaveLength(9);
  });
  it("preserves separate medical roles, distinct schools and the conditional federal ending", async () => {
    const { app } = await open("/factions");
    const medicine = app.find("#faction-medicine");
    expect(medicine.text()).toContain("Vivian");
    expect(medicine.text()).toContain("患者同意");
    expect(medicine.text()).toContain("独立报道");
    expect(medicine.text()).toContain("Helen");
    expect(app.find("#faction-university").text()).toContain("北山大学");
    expect(app.find("#faction-university").text()).toContain("同一所学校");
    const endings = app
      .findAll("#faction-federal .faction-routes a")
      .map((a) => a.attributes("href"));
    expect(endings).toEqual(["/routes/r5"]);
    expect(
      factionAtlas.entries.find((e) => e.id === "fbi")!.characterIds,
    ).toContain("C06");
    expect(app.find("#faction-fbi").text()).toContain("M52");
    expect(app.find("#faction-fbi").text()).toContain("Trey死于街头犯罪");
  });
  it("opens existing task details on the same page and recovers empty search results", async () => {
    const { app, router } = await open("/factions");
    await app.find("#faction-fbi .faction-timeline button").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions");
    expect(router.currentRoute.value.query.mission).toBe("M05");
    expect(app.find("dialog #detail-title").text()).toBe("联邦事务");
    await app.find('button[aria-label="关闭详情"]').trigger("click");
    await flushPromises();
    await app
      .find('input[aria-label="搜索势力"]')
      .setValue("nothing-matches-this-world");
    await flushPromises();
    expect(app.findAll(".faction-dossier")).toHaveLength(0);
    await app.find("main button.reset").trigger("click");
    await flushPromises();
    expect(app.findAll(".faction-dossier")).toHaveLength(9);
  });
});
