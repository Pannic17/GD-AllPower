import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { factionAtlas, factionPath } from "../src/data/factions";
import { characterById } from "../src/data/archive";
import { characterPath, profileById } from "../src/data/people";
import { useConceptGallery } from "../src/composables/useConceptGallery";
import FactionDossier from "../src/components/FactionDossier.vue";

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
const directoryIds = (app: VueWrapper) =>
  app
    .findAll(".faction-directory-card")
    .map((card) => card.attributes("data-institution"));

describe("other powers directory and independent dossiers", () => {
  it("offers concise illustrated destinations without embedding the full dossiers or the former jump row", async () => {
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
    expect(covers.size).toBe(factionAtlas.entries.length);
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

  it("presents the Black establishment as an independent network with reciprocal political cooperation rather than Bellandi membership", async () => {
    const family = factionAtlas.entries.find(
      (entry) => entry.id === "bellandi",
    )!;
    const establishment = factionAtlas.entries.find(
      (entry) => entry.id === "black-establishment",
    )!;
    expect(establishment.name).toBe("黑人建制派网络");
    expect(family.characterIds).not.toContain("C59");
    expect(family.characterIds).not.toContain("C05");
    expect(profileById("C05")!.factionId).toBe("party");
    expect(establishment.characterIds).toContain("C59");
    expect(establishment.characterIds).not.toContain("C48");
    const { app, router } = await open("/factions/bellandi");
    expect(
      app.find(`.faction-people a[href="${characterPath("C59")}"]`).exists(),
    ).toBe(false);
    expect(
      app.find(`.faction-people a[href="${characterPath("C05")}"]`).exists(),
    ).toBe(false);
    expect(app.find(".faction-political-network").exists()).toBe(false);
    const partnership = app.find(
      '.faction-connections a[href="/factions/black-establishment"]',
    );
    expect(partnership.exists()).toBe(true);
    expect(partnership.text()).toContain("合作");
    await partnership.trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe(
      "/factions/black-establishment",
    );
    expect(app.find("main h1").text()).toBe(establishment.name);
    expect(app.find(".faction-overview").text()).toContain("独立");
    expect(
      app
        .findAll(".faction-people a.faction-person")
        .map((link) => link.attributes("href")),
    ).toEqual(establishment.characterIds.map(characterPath));
    expect(
      app.find('.faction-connections a[href="/factions/bellandi"]').exists(),
    ).toBe(true);
    expect(
      app
        .find('.faction-quick-navigation [aria-current="page"]')
        .attributes("href"),
    ).toBe("/factions/black-establishment");
    for (const art of establishment.artworks)
      expect(
        app
          .findAll(".faction-postcard img")
          .some((image) => image.attributes("src")?.includes(art.src)),
      ).toBe(true);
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
    expect(directoryIds(app)).toHaveLength(factionAtlas.entries.length);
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

  it("preserves the unified dossiers and their sourced comparisons while keeping subordinate reference records out of the page presentation", async () => {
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
      const people = app.find(".faction-people-section");
      const structure = app.find(".faction-structure");
      const overview = app.find(".faction-overview");
      expect(people.find("h3").text()).toBe("相关人物");
      expect(
        people.element.compareDocumentPosition(structure.element) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        structure.element.compareDocumentPosition(overview.element) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      const peopleCards = people.findAll("a.faction-person");
      expect(peopleCards.map((card) => card.attributes("href"))).toEqual(
        entry.characterIds.map(characterPath),
      );
      for (const [index, id] of entry.characterIds.entries()) {
        const card = peopleCards[index]!;
        const character = characterById(id)!;
        expect(card.find(".character-portrait img").exists()).toBe(true);
        expect(card.find("strong").text()).toBe(character.name);
        expect(card.find("small").text()).toBe(character.role);
        const profile = profileById(id)!;
        const premise = (profile.motivation || profile.tagline).trim();
        expect(premise).not.toBe("");
        expect(card.find(".faction-person-premise").text()).toBe(premise);
        expect(card.text()).not.toContain("undefined");
      }
      const postcards = app.findAll(".faction-postcard[data-scroll-scene]");
      expect(postcards).toHaveLength(entry.artworks.length);
      for (const postcard of postcards) {
        expect(postcard.find("img").exists()).toBe(true);
        expect(postcard.find("button").attributes("aria-label")).toContain(
          "放大概念图",
        );
      }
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
    expect(historyCount).toBe(
      factionAtlas.entries.filter((entry) => entry.history.sections.length > 0)
        .length,
    );
    expect(topicCount).toBe(
      factionAtlas.entries.reduce(
        (count, entry) => count + entry.history.sections.length,
        0,
      ),
    );
    expect(artworks.size).toBe(
      new Set(
        factionAtlas.entries.flatMap((entry) =>
          entry.artworks.map((art) => art.src),
        ),
      ).size,
    );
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
      ...(entry.institutions || []).flatMap(
        (institution) => institution.artworks,
      ),
    ]);
    expect(new Set(retainedArtworks.map((art) => art.src)).size).toBe(24);
  }, 15000);

  it("automatically uses scroll motion while respecting reduced motion without exposing pause controls", async () => {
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
    const { app } = await open("/factions/bellandi");
    const dossier = app.find(".faction-dossier");
    const postcardCount = dossier.findAll(
      ".faction-postcard[data-scroll-scene]",
    ).length;
    const content = dossier.text();
    expect(postcardCount).toBeGreaterThan(1);
    expect(dossier.classes()).not.toContain("motion-enabled");
    expect(dossier.find(".faction-motion-toggle").exists()).toBe(false);
    preference.matches = false;
    preference.dispatchEvent(new Event("change"));
    await flushPromises();
    expect(dossier.classes()).toContain("motion-enabled");
    expect(dossier.find(".faction-motion-toggle").exists()).toBe(false);
    preference.matches = true;
    preference.dispatchEvent(new Event("change"));
    await flushPromises();
    expect(dossier.classes()).not.toContain("motion-enabled");
    expect(dossier.find(".faction-motion-toggle").exists()).toBe(false);
    expect(
      dossier.findAll(".faction-postcard[data-scroll-scene]"),
    ).toHaveLength(postcardCount);
    expect(dossier.find(".faction-overview").text()).toContain(
      factionAtlas.entries.find((entry) => entry.id === "bellandi")!.summary,
    );
    expect(dossier.text()).toBe(content);
  });

  it("falls back to the complete static dossier when browser motion APIs are unavailable", async () => {
    vi.stubGlobal("matchMedia", undefined);
    vi.stubGlobal("requestAnimationFrame", undefined);
    const { app } = await open("/factions/medicine");
    const dossier = app.find(".faction-dossier");
    expect(dossier.classes()).not.toContain("motion-enabled");
    expect(dossier.find(".faction-motion-toggle").exists()).toBe(false);
    expect(
      dossier.findAll(".faction-postcard[data-scroll-scene]"),
    ).toHaveLength(2);
    expect(dossier.findAll(".faction-person")).toHaveLength(
      factionAtlas.entries.find((entry) => entry.id === "medicine")!
        .characterIds.length,
    );
    expect(dossier.find(".faction-overview").text()).toContain("Vivian");
    expect(dossier.find(".faction-art-spread").text().length).toBeGreaterThan(
      40,
    );
  });

  it("renders historical context by its content rather than a three-topic template", async () => {
    const router = createArchiveRouter(createMemoryHistory());
    await router.push("/factions/fbi");
    await router.isReady();
    const entry = factionAtlas.entries.find((item) => item.id === "fbi")!;
    for (const count of [0, 1, 4]) {
      wrapper?.unmount();
      const sections = Array.from({ length: count }, (_, index) => ({
        ...entry.history.sections[index % entry.history.sections.length]!,
        title: `Historical comparison ${index + 1}`,
      }));
      wrapper = mount(FactionDossier, {
        props: { entry: { ...entry, history: { ...entry.history, sections } } },
        global: { plugins: [router] },
      });
      await flushPromises();
      expect(wrapper.findAll(".faction-history-topic")).toHaveLength(count);
      expect(wrapper.find(".faction-history").exists()).toBe(count > 0);
      if (count === 0)
        expect(wrapper.find(".faction-history-shortcut").exists()).toBe(false);
      expect(wrapper.find(".faction-people-section").exists()).toBe(true);
    }
  });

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

  it("provides an active data-driven submenu and sequential dossier navigation without promoting subordinate police", async () => {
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
    await router.push(factionPath(factionAtlas.entries[0]!.id));
    await flushPromises();
    expect(app.find(".faction-detail-previous").exists()).toBe(false);
    await router.push(
      factionPath(factionAtlas.entries[factionAtlas.entries.length - 1]!.id),
    );
    await flushPromises();
    expect(app.find(".faction-detail-next").exists()).toBe(false);
  });
});
