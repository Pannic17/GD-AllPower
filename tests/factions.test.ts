import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { factionAtlas, factionPath } from "../src/data/factions";
import { characterPath } from "../src/data/people";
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
const directoryIds = (app: VueWrapper) =>
  app
    .findAll(".faction-directory-card")
    .map((card) => card.attributes("data-institution"));

describe("other powers directory and independent dossiers", () => {
  it("offers nine concise illustrated destinations without embedding the full dossiers or the former jump row", async () => {
    const { app } = await open("/factions");
    expect(directoryIds(app)).toEqual(
      factionAtlas.entries.map((entry) => entry.id),
    );
    expect(app.find(".faction-dossier").exists()).toBe(false);
    expect(app.find(".faction-history").exists()).toBe(false);
    expect(app.find(".factions-jump").exists()).toBe(false);
    const cards = app.findAll(".faction-directory-card");
    const covers = new Set<string>();
    for (const [index, entry] of factionAtlas.entries.entries()) {
      const card = cards[index]!;
      expect(card.text()).toContain(entry.name);
      expect(card.text()).toContain(entry.summary);
      expect(card.findAll("img")).toHaveLength(1);
      const cover = card.find("img").attributes("src");
      expect(cover).toContain(
        entry.artworks.find((art) => art.key === "exterior")!.src,
      );
      covers.add(cover!);
      expect(card.attributes("href")).toBe(factionPath(entry.id));
    }
    expect(covers.size).toBe(9);
    expect(app.find("main a[download]").attributes("href")).toContain(
      "ALL_POWER_Factions_Atlas.md",
    );
    expect(
      app
        .findAll("#nav .nav-item")
        .slice(6, 8)
        .map((link) => link.text()),
    ).toEqual(["C1党派介绍", "C2其他势力"]);
  });

  it("keeps content-wide search and type filters when entering a dossier and returning to the directory", async () => {
    const { app, router } = await open("/factions?kind=knowledge");
    expect(directoryIds(app)).toEqual(["university", "medicine"]);
    await app.find('input[aria-label="搜索势力"]').setValue("John Caldwell");
    await flushPromises();
    expect(directoryIds(app)).toEqual(["medicine"]);
    await app
      .find('.faction-directory-card[data-institution="medicine"]')
      .trigger("click");
    await vi.waitFor(
      () => expect(router.currentRoute.value.path).toBe("/factions/medicine"),
      { timeout: 5000 },
    );
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions/medicine");
    expect(router.currentRoute.value.query).toEqual({
      kind: "knowledge",
      q: "John Caldwell",
    });
    expect(app.findAll(".faction-dossier")).toHaveLength(1);
    await app.find(".faction-detail-directory").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions");
    expect(router.currentRoute.value.query).toEqual({
      kind: "knowledge",
      q: "John Caldwell",
    });
    expect(directoryIds(app)).toEqual(["medicine"]);

    await router.push("/factions?q=Kincaid");
    await flushPromises();
    expect(directoryIds(app)).toEqual(["state"]);
    await app
      .find('.faction-directory-card[data-institution="state"]')
      .trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions/state");
    expect(app.find("#faction-state .faction-structure").text()).toContain(
      "Kincaid",
    );
    await app.find(".faction-detail-directory").trigger("click");
    await flushPromises();
    await app.find('input[aria-label="搜索势力"]').setValue("Russell V. Vance");
    await flushPromises();
    expect(directoryIds(app)).toEqual(["state"]);
    await app
      .find('input[aria-label="搜索势力"]')
      .setValue("nothing-matches-this-world");
    await flushPromises();
    expect(directoryIds(app)).toEqual([]);
    await app.find("main button.reset").trigger("click");
    await flushPromises();
    expect(directoryIds(app)).toHaveLength(9);
    await app.find('input[aria-label="搜索势力"]').setValue("HOLC");
    await flushPromises();
    expect(directoryIds(app)).toEqual(["capital"]);
  });

  it("separates FBI and NCPD while presenting state and county policing as one supporting responsibility within the state dossier", async () => {
    const { app, router } = await open("/factions/fbi");
    expect(
      app
        .findAll(".faction-dossier")
        .map((entry) => entry.attributes("data-institution")),
    ).toEqual(["fbi"]);
    expect(app.find("#faction-ncpd").exists()).toBe(false);
    expect(app.find("#faction-fbi").text()).toContain("M52");
    expect(app.find("#faction-fbi").text()).toContain("Trey死于街头犯罪");
    expect(
      factionAtlas.entries.find((entry) => entry.id === "fbi")!.characterIds,
    ).toContain("C06");
    await router.push("/factions/state");
    await flushPromises();
    const state = app.find("#faction-state");
    expect(state.find("h1").text()).toBe("哥伦比亚州政府");
    expect(document.title).toBe("哥伦比亚州政府 | ALL POWER V5.0");
    expect(app.findAll(".faction-dossier")).toHaveLength(1);
    expect(state.find(".faction-subinstitution").exists()).toBe(false);
    expect(state.find(".faction-institution-nav").exists()).toBe(false);
    expect(state.findAll(".faction-history")).toHaveLength(1);
    expect(state.findAll(".faction-timeline")).toHaveLength(1);
    expect(
      state.findAll(".faction-overview img,.faction-art-spread img"),
    ).toHaveLength(2);
    const policing = state
      .findAll(".faction-structure > section")
      .find((part) => part.find("h4").text() === "州警与县警");
    expect(policing).toBeDefined();
    expect(policing!.text()).toContain("Vance");
    expect(policing!.text()).toContain("Kincaid");
    for (const id of ["C58", "C57"])
      expect(policing!.find(`a[href="${characterPath(id)}"]`).exists()).toBe(
        true,
      );
    for (const institution of ["state-police", "county-police"])
      for (const prefix of ["faction-", "history-"])
        expect(policing!.find(`#${prefix}${institution}`).exists()).toBe(true);
    expect(
      app.find('.faction-nav-item[href="/factions/county-police"]').exists(),
    ).toBe(false);
    expect(
      app.find('.faction-nav-item[href="/factions/state-police"]').exists(),
    ).toBe(false);

    await router.push("/factions/ncpd");
    await flushPromises();
    expect(app.find("#faction-ncpd").text()).toContain("西区分局");
    expect(app.find("#faction-county-police").exists()).toBe(false);
    expect(app.find(".faction-color-label").exists()).toBe(false);
    await app
      .find(
        '#faction-ncpd .faction-people a[href="/characters/nathaniel-ellis"]',
      )
      .trigger("click");
    await flushPromises();
    await vi.waitFor(() =>
      expect(router.currentRoute.value.path).toBe(
        "/characters/nathaniel-ellis",
      ),
    );
    await flushPromises();
    expect(app.find(".person-background").text()).toContain("M54");
  });

  it("preserves the nine unified dossiers and their sourced comparisons while keeping subordinate reference records out of the page presentation", async () => {
    const { app, router } = await open("/factions/bellandi");
    let dossierCount = 0;
    let historyCount = 0;
    let topicCount = 0;
    const artworks = new Set<string>();
    for (const entry of factionAtlas.entries) {
      await router.push(factionPath(entry.id));
      await flushPromises();
      expect(app.findAll(".faction-dossier")).toHaveLength(1);
      expect(app.find(".faction-dossier").attributes("data-institution")).toBe(
        entry.id,
      );
      expect(app.find("main h1").text()).toContain(entry.name);
      for (const item of [entry]) {
        const dossier = app.find(`#faction-${item.id}`);
        expect(dossier.exists()).toBe(true);
        dossierCount++;
        const paragraphs = [
          item.summary,
          ...item.overview,
          ...item.structure.map((part) => part.text),
          item.scene.text,
          ...item.goals,
          ...item.resources,
          ...item.limits,
          ...item.phases.map((phase) => phase.text),
          item.boundary,
          item.history.intro,
          ...item.history.sections.flatMap((topic) => [
            topic.realWorld,
            topic.adaptation,
          ]),
          ...(item.politicalNetwork
            ? [item.politicalNetwork.intro, ...item.politicalNetwork.paragraphs]
            : []),
        ];
        for (const paragraph of paragraphs)
          expect(dossier.text()).toContain(paragraph);
      }
      historyCount += app.findAll(".faction-history").length;
      topicCount += app.findAll(".faction-history-topic").length;
      for (const topic of app.findAll(".faction-history-topic")) {
        expect(
          topic.findAll(".faction-history-comparison>section"),
        ).toHaveLength(2);
        expect(
          topic.findAll(".faction-history-sources a").length,
        ).toBeGreaterThan(0);
        expect(
          topic
            .findAll(".faction-history-sources a")
            .every((link) => link.attributes("href")?.startsWith("https://")),
        ).toBe(true);
      }
      for (const image of app.findAll(
        ".faction-overview img,.faction-art-spread img,.faction-network-spread img",
      )) {
        const src = image.attributes("src")!;
        expect(src).toContain("/factions/");
        artworks.add(src);
      }
    }
    expect(dossierCount).toBe(factionAtlas.entries.length);
    expect(historyCount).toBe(factionAtlas.entries.length);
    expect(topicCount).toBe(
      factionAtlas.entries.reduce(
        (count, entry) => count + entry.history.sections.length,
        0,
      ),
    );
    expect(artworks.size).toBe(20);
    const stateReferences = factionAtlas.entries.find(
      (entry) => entry.id === "state",
    )!.institutions!;
    expect(stateReferences.map((entry) => entry.id)).toEqual([
      "state-police",
      "county-police",
    ]);
    for (const institution of stateReferences) {
      expect(institution.overview.length).toBeGreaterThan(1);
      expect(institution.history.sections).toHaveLength(3);
      expect(institution.artworks).toHaveLength(2);
      expect(institution.characterIds.length).toBeGreaterThan(0);
    }
    const retainedArtworks = factionAtlas.entries.flatMap((entry) => [
      ...entry.artworks,
      ...(entry.politicalNetwork?.artworks || []),
      ...(entry.institutions || []).flatMap(
        (institution) => institution.artworks,
      ),
    ]);
    expect(new Set(retainedArtworks.map((art) => art.src)).size).toBe(24);
  }, 15000);

  it("retains medical ethics, distinct school identities and the federal military branch on their respective pages", async () => {
    const { app, router } = await open("/factions/medicine");
    const medicine = app.find("#faction-medicine");
    for (const text of [
      "Vivian",
      "患者同意",
      "独立报道",
      "Helen",
      "不能相互替代",
    ])
      expect(medicine.text()).toContain(text);
    await app
      .find("#history-medicine .faction-history-missions button")
      .trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions/medicine");
    expect(router.currentRoute.value.query.mission).toBe("M06");
    await app.find('button[aria-label="关闭详情"]').trigger("click");
    await flushPromises();
    await router.push("/factions/university");
    await flushPromises();
    expect(app.find("#faction-university").text()).toContain("北山大学");
    expect(app.find("#faction-university").text()).toContain("同一所学校");
    await router.push("/factions/federal");
    await flushPromises();
    expect(
      app
        .findAll("#faction-federal .faction-routes a")
        .map((link) => link.attributes("href")),
    ).toEqual(["/routes/r5"]);
    expect(app.find("#history-federal").text()).toContain("R5");
    await router.push("/factions/state");
    await flushPromises();
    expect(app.find("#history-state").text()).toContain("1985年");
  });

  it("opens task details and scene galleries inside the selected dossier, then closes them when leaving it", async () => {
    const { app, router } = await open("/factions/fbi");
    await app.find("#faction-fbi .faction-timeline button").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions/fbi");
    expect(router.currentRoute.value.query.mission).toBe("M05");
    expect(app.find("dialog #detail-title").text()).toBe("联邦事务");
    await app.find('button[aria-label="关闭详情"]').trigger("click");
    await flushPromises();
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
    expect(router.currentRoute.value.path).toBe("/factions/fbi");
    await router.push("/factions/ncpd");
    await flushPromises();
    expect(gallery.attributes("open")).toBeUndefined();
  });

  it("follows cross-institution links while keeping subordinate policing inside the single state introduction", async () => {
    const { app, router } = await open(
      "/factions/medicine?kind=knowledge&q=John%20Caldwell",
    );
    await app
      .find('#faction-medicine .faction-connections a[href="/factions/fbi"]')
      .trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions/fbi");
    expect(router.currentRoute.value.query).toEqual({});
    expect(
      app
        .findAll(".faction-dossier")
        .map((entry) => entry.attributes("data-institution")),
    ).toEqual(["fbi"]);
    await router.push("/factions/state");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions/state");
    expect(app.find(".faction-institution-nav").exists()).toBe(false);
    expect(app.find(".faction-subinstitution").exists()).toBe(false);
    expect(
      app
        .find(
          '#faction-state .faction-connections a[href="/factions/state#faction-county-police"]',
        )
        .exists(),
    ).toBe(false);
    expect(
      app
        .find(
          '#faction-state .faction-connections a[href="/factions/state#faction-state-police"]',
        )
        .exists(),
    ).toBe(false);
    expect(app.find("#faction-state #faction-county-police").exists()).toBe(
      true,
    );
  });

  it("keeps legacy faction and history anchors, redirects subordinate institution paths, and rejects unknown detail identifiers", async () => {
    const { app, router } = await open(
      "/factions?q=Kincaid#faction-county-police",
    );
    expect(router.currentRoute.value.path).toBe("/factions/state");
    expect(router.currentRoute.value.hash).toBe("#faction-county-police");
    expect(router.currentRoute.value.query.q).toBe("Kincaid");
    expect(app.find("#faction-state #faction-county-police").exists()).toBe(
      true,
    );
    await router.push("/factions?kind=knowledge#history-medicine");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions/medicine");
    expect(router.currentRoute.value.hash).toBe("#history-medicine");
    expect(router.currentRoute.value.query.kind).toBe("knowledge");
    await router.push("/factions/state-police?source=bookmark");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions/state");
    expect(router.currentRoute.value.hash).toBe("#faction-state-police");
    expect(router.currentRoute.value.query.source).toBe("bookmark");
    for (const institution of ["state-police", "county-police"]) {
      await router.push(`/factions?source=old-history#history-${institution}`);
      await flushPromises();
      expect(router.currentRoute.value.path).toBe("/factions/state");
      expect(router.currentRoute.value.hash).toBe(`#history-${institution}`);
      expect(router.currentRoute.value.query.source).toBe("old-history");
      expect(app.find(`#history-${institution}`).exists()).toBe(true);
      expect(app.findAll(".faction-history")).toHaveLength(1);
    }
    await router.push("/factions/unknown-faction");
    await flushPromises();
    expect(router.currentRoute.value.name).toBe("not-found");
  });

  it("provides an active nine-item submenu and sequential dossier navigation without promoting subordinate police", async () => {
    const { app, router } = await open("/factions/medicine?kind=knowledge");
    const submenu = app.find(".faction-quick-navigation");
    expect(submenu.attributes()).toHaveProperty("open");
    const destinations = submenu.findAll(".faction-nav-item");
    expect(destinations.map((link) => link.attributes("href"))).toEqual(
      factionAtlas.entries.map((entry) => factionPath(entry.id)),
    );
    expect(
      destinations.filter((link) => link.attributes("aria-current") === "page"),
    ).toHaveLength(1);
    expect(submenu.find('[aria-current="page"]').attributes("href")).toBe(
      "/factions/medicine",
    );
    expect(
      app.find('.nav-item[data-navigation-item="C2"]').classes(),
    ).toContain("active");
    expect(document.title).toBe("医学机构与社区医生 | ALL POWER V5.0");
    const previous = router.resolve(
      app.find(".faction-detail-previous").attributes("href")!,
    );
    const next = router.resolve(
      app.find(".faction-detail-next").attributes("href")!,
    );
    expect(previous.path).toBe("/factions/university");
    expect(next.path).toBe("/factions/federal");
    expect(previous.query.kind).toBe("knowledge");
    expect(next.query.kind).toBe("knowledge");
    await app.find(".faction-detail-next").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions/federal");
    expect(app.find("#faction-federal").exists()).toBe(true);

    await app.find(".mobile-navigation-toggle").trigger("click");
    expect(
      app.find(".mobile-navigation-toggle").attributes("aria-expanded"),
    ).toBe("true");
    await app.find('.faction-nav-item[href="/factions/ncpd"]').trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/factions/ncpd");
    expect(
      app.find(".mobile-navigation-toggle").attributes("aria-expanded"),
    ).toBe("false");
    expect(
      app
        .find('.faction-quick-navigation [aria-current="page"]')
        .attributes("href"),
    ).toBe("/factions/ncpd");
    await router.push("/factions/bellandi");
    await flushPromises();
    expect(app.find(".faction-detail-previous").exists()).toBe(false);
    await router.push("/factions/community");
    await flushPromises();
    expect(app.find(".faction-detail-next").exists()).toBe(false);
  });
});
