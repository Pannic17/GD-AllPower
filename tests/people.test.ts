import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { mount, flushPromises, type VueWrapper } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import App from "../src/App.vue";
import { createArchiveRouter } from "../src/router";
import { peopleData, characterPath, historicalData } from "../src/data/people";
import { archive } from "../src/data/archive";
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
describe("character dossiers and historical people", () => {
  it("groups independent local political actors together while keeping Clarence outside the Bellandi family", async () => {
    const { app, router } = await open("/characters?faction=local-politics");
    const localPolitics = peopleData.directoryGroups.find(
      (group) => group.id === "local-politics",
    )!;
    expect(localPolitics.title).toBe("地方政治势力");
    expect(localPolitics.factionIds).toEqual(
      expect.arrayContaining(["bellandi", "black-establishment"]),
    );
    const localPeople = peopleData.characters.filter((person) =>
      localPolitics.factionIds.includes(person.factionId),
    );
    expect(app.findAll(".person-card")).toHaveLength(localPeople.length);
    expect(app.find("#faction-local-politics h2").text()).toContain(
      "地方政治势力",
    );
    expect(app.find("#faction-local-politics").text()).toContain("Redmond");
    expect(
      peopleData.characters
        .filter((person) => person.factionId === "bellandi")
        .map((person) => person.id),
    ).toEqual(["C48", "C49", "C50", "C51", "C52"]);
    for (const faction of ["bellandi", "black-establishment"]) {
      await router.push(`/characters?faction=${faction}`);
      await flushPromises();
      expect(app.findAll(".faction-section")).toHaveLength(1);
      expect(app.find("#faction-local-politics").exists()).toBe(true);
      expect(app.findAll(".person-card")).toHaveLength(localPeople.length);
    }
    await app
      .find('.person-card h3 a[href="/characters/clarence-redmond"]')
      .trigger("click");
    await vi.waitFor(() =>
      expect(app.find(".person-background").exists()).toBe(true),
    );
    await flushPromises();
    expect(app.find(".person-role").text()).toContain("市议员");
    expect(archive.missions.find((m) => m.id === "M04")!.characterIds).toEqual([
      "C05",
      "C59",
      "C10",
    ]);
    expect(archive.missions.find((m) => m.id === "M22")!.characterIds).toEqual(
      expect.arrayContaining(["C48", "C49", "C59"]),
    );
    expect(peopleData.characters.find((p) => p.id === "C59")!.factionId).toBe(
      "black-establishment",
    );
    expect(app.find(".character-page").attributes("data-faction")).toBe(
      "black-establishment",
    );
    expect(app.find(".person-back").text()).toContain("地方政治势力");
    expect(app.find(".person-background").text()).toContain("1967");
    expect(app.find(".person-background").text()).toContain("Robert方案被否决");
    expect(app.find("main").text()).toContain("Marion Barry");
    expect(app.find("#relationships").text()).toContain("Robert");
    expect(app.find("#relationships").text()).toContain("Trey");
    await router.push("/factions?q=Redmond");
    await flushPromises();
    await app
      .find('.faction-directory-card[data-institution="black-establishment"]')
      .trigger("click");
    await vi.waitFor(
      () =>
        expect(router.currentRoute.value.path).toBe(
          "/factions/black-establishment",
        ),
      { timeout: 5000 },
    );
    await flushPromises();
    expect(app.find("#faction-black-establishment").text()).toContain("1979");
    expect(
      app.find("#faction-black-establishment").findAll(".faction-history-topic")
        .length,
    ).toBeGreaterThan(0);
    await router.push("/missions?mission=M51");
    await flushPromises();
    expect(app.find("dialog").text()).toContain("Redmond");
    expect(app.find("dialog").text()).toContain("不进入党内投票");
  });
  it("merges police into one directory group while preserving institutional affiliations", async () => {
    const { app, router } = await open("/characters?faction=law-enforcement");
    expect(app.findAll(".faction-section")).toHaveLength(1);
    expect(app.find(".faction-section h2").text()).toContain("FBI和警察");
    expect(app.findAll(".person-card")).toHaveLength(8);
    expect(
      app.find('select[aria-label="筛选人物派系"]').findAll("option"),
    ).toHaveLength(10);
    for (const [id, affiliation] of [
      ["C30", "fbi"],
      ["C55", "ncpd"],
      ["C57", "county-police"],
      ["C58", "state-police"],
    ]) {
      expect(peopleData.characters.find((p) => p.id === id)!.factionId).toBe(
        affiliation,
      );
      await router.push("/characters?faction=" + affiliation);
      await flushPromises();
      expect(app.findAll(".person-card")).toHaveLength(8);
      expect(app.findAll(".faction-section")).toHaveLength(1);
    }
    await router.push(characterPath("C55"));
    await flushPromises();
    expect(app.find("h1").text()).toContain("Ellis");
    expect(app.find(".person-background").text()).toContain("虚假报告");
    expect(app.find("#relationships").text()).toContain("Donnelly");
    await app.find(".person-back").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.query.faction).toBe("law-enforcement");
    expect(app.findAll(".person-card")).toHaveLength(8);
    await router.push("/characters?faction=law-enforcement&q=Ellis");
    await flushPromises();
    expect(app.findAll(".person-card")).toHaveLength(1);
    expect(app.find(".person-role").text()).toContain("NCPD");
  });
  it("places the protagonist and character directory in the people group without a separate relationship section", async () => {
    const { app } = await open("/characters");
    const navigation = app
      .findAll("#nav .nav-item")
      .map((a) => a.attributes("href"));
    expect(navigation.slice(0, 8)).toEqual([
      "/city",
      "/districts",
      "/map",
      "/overview",
      "/protagonist",
      "/characters",
      "/parties",
      "/factions",
    ]);
    expect(app.findAll(".person-card")).toHaveLength(58);
    expect(app.findAll(".faction-section")).toHaveLength(9);
    expect(
      app
        .findAll(".person-card img")
        .every((img) => img.attributes("src")?.endsWith(".webp")),
    ).toBe(true);
    expect(new Set(peopleData.characters.map((p) => p.portrait.src)).size).toBe(
      59,
    );
  });
  it("restores faction filters, searches portraits, and opens a dedicated profile", async () => {
    const { app, router } = await open("/characters?faction=medicine");
    expect(app.findAll(".person-card")).toHaveLength(8);
    expect(app.find(".faction-section").attributes("data-faction")).toBe(
      "medicine",
    );
    await app.find('input[aria-label="搜索人物"]').setValue("Caldwell");
    await flushPromises();
    expect(app.findAll(".person-card")).toHaveLength(1);
    await app.find(".person-card h3 a").trigger("click");
    await flushPromises();
    await vi.waitFor(() =>
      expect(router.currentRoute.value.path).toBe(characterPath("C40")),
    );
    await flushPromises();
    expect(app.find("main").text()).toContain("危地马拉");
    expect(app.find("main").text()).toContain("患者");
    expect(app.find(".person-hero img").attributes("alt")).toContain("虚构");
  });
  it("validates all character routes and updates reused profile pages without stale identity", async () => {
    const { app, router } = await open(characterPath("C05"));
    expect(app.find("main").text()).toContain("所有路线必然存活");
    expect(app.find("main").text()).toContain("跨性别女性");
    await router.push(characterPath("C02"));
    await flushPromises();
    expect(app.find("h1").text()).toBe("Robert Shaw");
    expect(app.find(".person-background").text()).toContain("仍然留在新迦太基");
    expect(app.find(".person-background").text()).toContain("此后才赴好莱坞");
    for (const p of peopleData.characters) {
      await router.push(`/characters/${p.slug}`);
      expect(router.currentRoute.value.name).not.toBe("not-found");
    }
    await router.push("/characters/does-not-exist");
    expect(router.currentRoute.value.name).toBe("not-found");
  });
  it("embeds scoped relationships and navigates to another character by keyboard", async () => {
    const { app, router } = await open(
      "/relationships?person=C06&type=betrayal",
    );
    expect(router.currentRoute.value.path).toBe(characterPath("C06"));
    expect(router.currentRoute.value.hash).toBe("#relationships");
    expect(router.currentRoute.value.query.relationType).toBe("betrayal");
    expect(app.find("h1").text()).toBe("William O'Connor");
    expect(app.findAll(".relationship-record")).toHaveLength(2);
    expect(
      app
        .findAll("#nav a")
        .some((a) => a.attributes("href")?.startsWith("/relationships")),
    ).toBe(false);
    await app
      .find('g[aria-label="阅读Simone Carter的人物档案与关系"]')
      .trigger("keydown", { key: "Enter" });
    await flushPromises();
    expect(router.currentRoute.value.path).toBe(characterPath("C05"));
    expect(router.currentRoute.value.query.relationType).toBeUndefined();
    expect(app.findAll(".simone-personal-card")).toHaveLength(10);
    expect(app.find(".simone-connections h2").exists()).toBe(true);
  });
  it("clears all relationship filters together and keeps records local to the profile", async () => {
    const { app, router } = await open(
      characterPath("C06") +
        "?relationType=betrayal&relationFaction=family&relationQ=missing#relationships",
    );
    expect(app.findAll(".relationship-record")).toHaveLength(0);
    await app.find("#relationships button.reset").trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.query).toEqual({});
    expect(app.findAll(".relationship-record")).toHaveLength(
      archive.relationships.filter((r) => r.from === "C06" || r.to === "C06")
        .length,
    );
    await app.find('input[aria-label="搜索本人人物关系"]').setValue("Franklin");
    await flushPromises();
    expect(app.findAll(".relationship-record")).toHaveLength(1);
    expect(app.find(".relationship-record").text()).toContain(
      "Franklin Humphrey",
    );
  });
  it("shows an explicit empty relationship section and redirects old overview bookmarks", async () => {
    const { app, router } = await open(characterPath("C54") + "#relationships");
    expect(app.find("#relationships").exists()).toBe(true);
    expect(app.find(".person-relations-empty").text()).toContain("尚未");
    expect(app.find(".relations-graph").exists()).toBe(false);
    await router.push("/relationships?person=all");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/characters");
    await router.push("/relationships?person=unknown");
    expect(router.currentRoute.value.path).toBe("/characters");
  });
  it("prioritizes Audrey's leader and university ties and exposes them on both profiles", async () => {
    const { app, router } = await open(characterPath("C13") + "#relationships");
    expect(app.findAll(".relationship-record")).toHaveLength(5);
    const links = app.findAll(".relationship-record>.person-read");
    expect(links.slice(0, 3).map((a) => a.attributes("href"))).toEqual([
      characterPath("C01") + "#relationships",
      characterPath("C02") + "#relationships",
      characterPath("C14") + "#relationships",
    ]);
    expect(app.find(".person-background").text()).toContain(
      "不在PLP中央委员会",
    );
    expect(app.find(".person-background").text()).toContain("师友联系");
    for (const id of ["C01", "C02", "C14"]) {
      await router.push(characterPath(id) + "#relationships");
      await flushPromises();
      expect(app.find(".person-relations").text()).toContain("Audrey Dawson");
      expect(app.find(".person-background").text()).toContain("Audrey");
    }
    expect(archive.relationships).toHaveLength(58);
    expect(
      archive.missions.find((m) => m.id === "M18")!.characterIds,
    ).toContain("C13");
  });
  it("keeps actual people and sourced context separate inside fictional mission details", async () => {
    const { app, router } = await open("/missions?mission=M01");
    const context = app.find("dialog .historical-context");
    expect(context.exists()).toBe(true);
    expect(context.text()).toContain("角色原型参照");
    expect(context.text()).toContain("Vivian Malone");
    expect(context.text()).toContain("George Wallace");
    expect(
      context
        .findAll("a.historical-source")
        .every((a) => a.attributes("href")?.startsWith("https://")),
    ).toBe(true);
    await router.push("/missions?mission=M59");
    await flushPromises();
    expect(app.find("dialog .historical-context").text()).toContain("1989");
    expect(app.find("dialog .historical-context").text()).toContain("1972");
  });
  it("keeps the original Brooks link and ties her early organizing to the succession", async () => {
    const { app, router } = await open("/characters/eleanor-brooks");
    expect(router.currentRoute.value.path).toBe("/characters/evelyn-brooks");
    expect(app.find("h1").text()).toBe("Evelyn Brooks");
    const background = app.find(".person-background").text();
    for (const term of ["女工", "性少数", "领导三角"])
      expect(background).toContain(term);
    const mission = (id: string) => archive.missions.find((m) => m.id === id)!;
    for (const id of ["M04", "M05", "M10", "M13", "M35", "M44", "M54"]) {
      expect(mission(id).characterIds).toContain("C10");
    }
    expect(mission("M28").characterIds).toEqual(
      expect.arrayContaining(["C04", "C05"]),
    );
    expect(mission("M32").summary).toContain("出逃古巴");
    expect(mission("M34").summary).toContain("联邦轰炸");
    expect(mission("M36").summary).toContain("Simone接手");
    expect(mission("M42").characterIds).not.toContain("C04");
    expect(mission("M49").summary).toContain("驱逐");
  });
  it("retains event sources alongside the new Velvet character references", async () => {
    const { app } = await open("/missions?mission=M10");
    const context = app.find("dialog .historical-context");
    expect(context.text()).toContain("Evelyn Brooks");
    expect(context.text()).toContain("Elaine Brown");
    expect(
      context
        .find(".historical-event-sources a.historical-source")
        .attributes("href"),
    ).toContain("glbthistory.org");
  });
  it("keeps the historical index searchable without assigning fictional deeds to real people", async () => {
    const { app } = await open("/history?q=Buxtun");
    expect(
      app.findAll(".historical-people-index .historical-person-card"),
    ).toHaveLength(1);
    expect(app.find(".historical-people-index").text()).toContain(
      "Peter Buxtun",
    );
    expect(historicalData.people).toHaveLength(43);
    const { peopleForMission } = await import("../src/data/people");
    for (const m of archive.missions)
      expect(
        peopleForMission(m).every(
          (entry) => entry.person && entry.person.sources.length,
        ),
      ).toBe(true);
  });
});
